/**
 * NAPS支付系统集成
 * API文档: https://documenter.getpostman.com/view/32291077/2sA3sAi7rD
 */

import crypto from 'crypto';

// NAPS配置接口
interface NAPSConfig {
  merCode: string;      // 商户代码
  privateKey: string;   // RSA私钥（PKCS8格式）
  publicKey: string;    // NAPS平台公钥
  apiUrl: string;       // API地址
  isSandbox: boolean;   // 是否沙箱环境
}

// 公共请求参数
interface NAPSRequest {
  mer_code: string;
  sn: string;           // 请求流水号
  param: Record<string, any>;
  timestamp: number;
  sign?: string;
}

// 公共返回参数
interface NAPSResponse {
  resp_code: number;
  resp_msg: string;
  sn: string;
  result?: Record<string, any>;
  timestamp: number;
  sign: string;
}

// Payment Link请求参数
interface PaymentLinkParams {
  amount: string;       // 金额
  currency: string;     // 货币代码
  country: string;      // 国家代码
  product_info: {
    product_id: string;
    product_name: string;
    product_desc: string;
    product_num: string;
    product_price: string;
    ip: string;
    user_agent: string;
    web_site: string;
  };
  redirect_url: string; // 支付完成后跳转URL
  notify_url?: string;  // 异步回调URL
  email?: string;
  first_name?: string;
  last_name?: string;
}

/**
 * RSA签名工具类
 */
class RSASignUtil {
  /**
   * 将对象转换为待签名字符串
   * 规则：按key的ASCII码升序排序，拼接为 key1=value1&key2=value2 格式
   */
  static mapToSignString(params: Record<string, any>): string {
    // 移除sign字段和空值
    const filteredParams: Record<string, any> = {};
    for (const [key, value] of Object.entries(params)) {
      if (key !== 'sign' && value !== null && value !== undefined && value !== '') {
        filteredParams[key] = value;
      }
    }

    // 递归处理嵌套对象
    const flattenObject = (obj: any, prefix = ''): Record<string, string> => {
      const result: Record<string, string> = {};
      
      if (typeof obj !== 'object' || obj === null) {
        return { [prefix]: String(obj) };
      }

      // 按key排序
      const sortedKeys = Object.keys(obj).sort();
      
      for (const key of sortedKeys) {
        const value = obj[key];
        const newKey = prefix ? `${prefix}.${key}` : key;
        
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          // 递归处理嵌套对象
          const nested = flattenObject(value, '');
          const nestedStr = Object.entries(nested)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([k, v]) => `${k}=${v}`)
            .join('&');
          result[key] = `{${nestedStr}}`;
        } else {
          result[key] = String(value);
        }
      }
      
      return result;
    };

    const flattened = flattenObject(filteredParams);
    const sortedKeys = Object.keys(flattened).sort();
    
    return sortedKeys
      .map(key => `${key}=${flattened[key]}`)
      .join('&');
  }

  /**
   * RSA2签名（SHA256WithRSA）
   */
  static sign(data: string, privateKey: string): string {
    try {
      // 格式化私钥
      const formattedKey = privateKey.includes('BEGIN PRIVATE KEY')
        ? privateKey
        : `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`;

      const sign = crypto.createSign('RSA-SHA256');
      sign.update(data, 'utf8');
      sign.end();

      const signature = sign.sign(formattedKey, 'base64');
      return signature;
    } catch (error) {
      console.error('RSA签名失败:', error);
      throw new Error('RSA签名失败');
    }
  }

  /**
   * RSA2验签
   */
  static verify(data: string, signature: string, publicKey: string): boolean {
    try {
      // 格式化公钥
      const formattedKey = publicKey.includes('BEGIN PUBLIC KEY')
        ? publicKey
        : `-----BEGIN PUBLIC KEY-----\n${publicKey}\n-----END PUBLIC KEY-----`;

      const verify = crypto.createVerify('RSA-SHA256');
      verify.update(data, 'utf8');
      verify.end();

      return verify.verify(formattedKey, signature, 'base64');
    } catch (error) {
      console.error('RSA验签失败:', error);
      return false;
    }
  }
}

/**
 * NAPS支付客户端
 */
export class NAPSPaymentClient {
  private config: NAPSConfig;

  constructor(config: NAPSConfig) {
    this.config = config;
  }

  /**
   * 生成请求流水号
   */
  private generateSN(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 10);
    return `${this.config.merCode}_${timestamp}_${random}`;
  }

  /**
   * 构建请求参数并签名
   */
  private buildRequest(param: Record<string, any>): NAPSRequest {
    const request: NAPSRequest = {
      mer_code: this.config.merCode,
      sn: this.generateSN(),
      param,
      timestamp: Math.floor(Date.now() / 1000),
    };

    // 生成签名
    const signString = RSASignUtil.mapToSignString(request);
    console.log('待签名字符串:', signString);
    
    const signature = RSASignUtil.sign(signString, this.config.privateKey);
    request.sign = signature;

    return request;
  }

  /**
   * 验证响应签名
   */
  private verifyResponse(response: NAPSResponse): boolean {
    const { sign, ...params } = response;
    const signString = RSASignUtil.mapToSignString(params);
    
    return RSASignUtil.verify(signString, sign, this.config.publicKey);
  }

  /**
   * 发送请求到NAPS平台
   */
  private async sendRequest(endpoint: string, params: Record<string, any>): Promise<NAPSResponse> {
    const request = this.buildRequest(params);
    const url = `${this.config.apiUrl}${endpoint}`;

    console.log('NAPS请求:', { url, request });

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`HTTP错误: ${response.status}`);
      }

      const result: NAPSResponse = await response.json();
      console.log('NAPS响应:', result);

      // 验证签名
      if (!this.verifyResponse(result)) {
        throw new Error('响应签名验证失败');
      }

      return result;
    } catch (error) {
      console.error('NAPS请求失败:', error);
      throw error;
    }
  }

  /**
   * 创建支付链接（Payment Link）
   */
  async createPaymentLink(params: PaymentLinkParams): Promise<{
    success: boolean;
    paymentUrl?: string;
    orderId?: string;
    message?: string;
  }> {
    try {
      const response = await this.sendRequest('/payment/link', params);

      if (response.resp_code === 0 && response.result) {
        return {
          success: true,
          paymentUrl: response.result.payment_url,
          orderId: response.result.naps_ref || response.sn,
        };
      } else {
        return {
          success: false,
          message: response.resp_msg || '创建支付链接失败',
        };
      }
    } catch (error: any) {
      return {
        success: false,
        message: error.message || '网络错误',
      };
    }
  }

  /**
   * 查询订单状态
   */
  async queryOrder(sn: string): Promise<{
    success: boolean;
    status?: string;
    amount?: string;
    message?: string;
  }> {
    try {
      const response = await this.sendRequest('/order/query', { sn });

      if (response.resp_code === 0 && response.result) {
        return {
          success: true,
          status: response.result.status,
          amount: response.result.amount,
        };
      } else {
        return {
          success: false,
          message: response.resp_msg || '查询订单失败',
        };
      }
    } catch (error: any) {
      return {
        success: false,
        message: error.message || '网络错误',
      };
    }
  }

  /**
   * 处理支付回调
   */
  handleCallback(callbackData: NAPSResponse): {
    success: boolean;
    orderId?: string;
    status?: string;
    amount?: string;
    message?: string;
  } {
    try {
      // 验证签名
      if (!this.verifyResponse(callbackData)) {
        return {
          success: false,
          message: '回调签名验证失败',
        };
      }

      if (callbackData.resp_code === 0 && callbackData.result) {
        return {
          success: true,
          orderId: callbackData.result.naps_ref || callbackData.sn,
          status: callbackData.result.status,
          amount: callbackData.result.amount,
        };
      } else {
        return {
          success: false,
          message: callbackData.resp_msg || '支付失败',
        };
      }
    } catch (error: any) {
      return {
        success: false,
        message: error.message || '处理回调失败',
      };
    }
  }
}

/**
 * 创建NAPS支付客户端实例
 */
export function createNAPSClient(): NAPSPaymentClient {
  const config: NAPSConfig = {
    merCode: process.env.NAPS_MER_CODE || '',
    privateKey: process.env.NAPS_PRIVATE_KEY || '',
    publicKey: process.env.NAPS_PUBLIC_KEY || '',
    apiUrl: process.env.NAPS_API_URL || 'https://domainname/api/sandbox',
    isSandbox: process.env.NODE_ENV !== 'production',
  };

  return new NAPSPaymentClient(config);
}
