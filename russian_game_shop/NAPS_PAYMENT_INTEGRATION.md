# NAPS支付系统集成说明

## 概述

GameVault网站已成功集成NAPS国际支付网关系统。NAPS是一个安全可靠的支付平台，支持多种支付方式，包括银行卡、电子钱包和加密货币。

## 技术实现

### 1. 核心模块

**文件位置**: `server/naps-payment.ts`

该模块包含：
- RSA2签名工具（SHA256WithRSA算法）
- NAPS支付客户端类
- 支付链接创建
- 订单查询
- 支付回调处理

### 2. API集成

#### 创建支付链接
```typescript
// 后端路由: trpc.payment.createPaymentLink
// 输入: { orderId: number }
// 输出: { success: boolean, paymentUrl?: string, orderId?: string }
```

#### 处理支付回调
```typescript
// 后端路由: trpc.payment.handleCallback
// 输入: NAPS回调数据
// 输出: { success: boolean, status?: string }
```

### 3. 前端集成

**文件位置**: `client/src/pages/Checkout.tsx`

结账流程：
1. 用户填写联系信息
2. 确认订单商品
3. 点击"前往支付"按钮
4. 系统创建订单
5. 生成NAPS支付链接
6. 重定向到NAPS支付页面

## 配置要求

### 环境变量

需要在 `.env` 文件中配置以下变量：

```bash
# NAPS支付配置
NAPS_MER_CODE=your_merchant_code          # 商户代码
NAPS_PRIVATE_KEY=your_private_key         # RSA私钥（PKCS8格式）
NAPS_PUBLIC_KEY=naps_public_key           # NAPS平台公钥
NAPS_API_URL=https://api.naps.com/api    # API地址

# 前端URL（用于回调）
VITE_FRONTEND_URL=https://yourdomain.com
```

### RSA密钥生成

NAPS要求使用RSA2/PKCS8/2048位密钥：

```bash
# 生成私钥
openssl genrsa -out private_key.pem 2048

# 转换为PKCS8格式
openssl pkcs8 -topk8 -inform PEM -in private_key.pem -outform PEM -nocrypt -out private_key_pkcs8.pem

# 生成公钥
openssl rsa -in private_key.pem -pubout -out public_key.pem
```

将生成的公钥提供给NAPS平台进行配置。

## 签名机制

### 签名流程

1. **筛选参数**：移除sign字段和空值
2. **排序**：按key的ASCII码升序排序
3. **拼接**：组合为 `key1=value1&key2=value2` 格式
4. **签名**：使用SHA256WithRSA算法和私钥生成签名

### 验签流程

1. 提取sign字段
2. 按相同规则处理其他参数
3. 使用NAPS公钥验证签名

## 支付流程

### 用户支付流程

```
用户添加商品到购物车
    ↓
进入结账页面
    ↓
填写联系信息
    ↓
点击"前往支付"
    ↓
系统创建订单
    ↓
生成NAPS支付链接
    ↓
重定向到NAPS支付页面
    ↓
用户完成支付
    ↓
NAPS回调通知
    ↓
更新订单状态
    ↓
重定向回订单详情页
```

### 订单状态

- `pending`: 待支付
- `paid`: 已支付（处理中）
- `processing`: 处理中
- `completed`: 已完成
- `cancelled`: 已取消
- `refunded`: 已退款

## 测试环境

### 沙箱测试

NAPS提供沙箱环境用于测试：

**测试地址**: `https://domainname/api/sandbox`

### 金额前缀测试

通过设置金额首位数字模拟不同场景：

| 前缀 | 同步返回 | 查询结果 | 说明 |
|------|---------|---------|------|
| 1 | 成功 | 成功 | 模拟成功场景 |
| 2 | 失败 | 失败 | 模拟失败场景 |
| 3 | 处理中 | 成功 | 模拟异步成功 |
| 4 | 处理中 | 失败 | 模拟异步失败 |

示例：
- 金额 `100.00` → 成功
- 金额 `200.00` → 失败
- 金额 `300.00` → 异步成功

## 安全措施

1. **RSA2加密**：所有请求使用SHA256WithRSA签名
2. **HTTPS传输**：所有通信通过HTTPS加密
3. **签名验证**：验证所有回调请求的签名
4. **订单验证**：验证订单归属和状态
5. **私钥保护**：私钥仅存储在服务器端

## 回调处理

### 回调URL

```
POST /api/payment/callback
```

### 回调数据格式

```json
{
  "resp_code": 0,
  "resp_msg": "Success",
  "sn": "request_serial_number",
  "result": {
    "naps_ref": "payment_id",
    "status": "1",
    "amount": "100.00",
    "currency": "643"
  },
  "timestamp": 1234567890,
  "sign": "signature_string"
}
```

### 状态映射

- `status: "1"` → `completed`
- `status: "2"` → `cancelled`
- 其他 → `pending`

## 常见问题

### 1. 签名验证失败

**原因**：
- 私钥/公钥配置错误
- 参数排序不正确
- 编码格式不匹配

**解决**：
- 检查密钥格式（PKCS8）
- 确认参数按ASCII排序
- 使用UTF-8编码

### 2. 支付链接创建失败

**原因**：
- 商户代码错误
- API地址配置错误
- 订单信息不完整

**解决**：
- 验证NAPS_MER_CODE
- 检查NAPS_API_URL
- 确保订单包含所有必需字段

### 3. 回调未收到

**原因**：
- 回调URL不可访问
- 防火墙阻止
- HTTPS证书问题

**解决**：
- 确保服务器有公网IP
- 开放80/443端口
- 配置有效的SSL证书

## 生产部署

### 部署前检查

- [ ] 获取NAPS正式环境商户代码
- [ ] 生成并提交RSA公钥
- [ ] 配置生产环境变量
- [ ] 更新API地址为正式环境
- [ ] 配置回调URL白名单
- [ ] 测试完整支付流程
- [ ] 配置HTTPS证书
- [ ] 设置订单监控和告警

### 环境切换

```bash
# 开发环境
NAPS_API_URL=https://domainname/api/sandbox
NODE_ENV=development

# 生产环境
NAPS_API_URL=https://api.naps.com/api
NODE_ENV=production
```

## 监控和日志

### 日志记录

系统会记录以下信息：
- 支付请求日志
- 签名字符串
- API响应
- 回调数据
- 错误信息

### 监控指标

建议监控：
- 支付成功率
- 平均支付时间
- 回调延迟
- 签名验证失败率
- API错误率

## 技术支持

**NAPS官方文档**: https://documenter.getpostman.com/view/32291077/2sA3sAi7rD

**企业联系方式**:
- 名称: PERENNIALGRACE TRADING LIMITED
- 电话: +852 67225983
- 邮箱: binbin6785023@gmail.com

## 更新日志

### v1.0.0 (2025-11-04)

- ✅ 集成NAPS支付网关
- ✅ 实现RSA2签名机制
- ✅ 创建支付链接API
- ✅ 实现支付回调处理
- ✅ 更新前端结账流程
- ✅ 添加沙箱测试支持

---

© 2025 PERENNIALGRACE TRADING LIMITED. All rights reserved.
