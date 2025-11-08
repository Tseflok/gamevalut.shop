# GameVault 部署包说明

## 📦 包含内容

这个部署包包含了完整的GameVault俄罗斯游戏商店源代码和所有必要的配置文件。

### 文件清单

```
russian_game_shop/
├── client/                    # 前端源代码
│   ├── src/                  # React组件和页面
│   ├── public/               # 静态资源
│   └── index.html            # HTML模板
├── server/                    # 后端源代码
│   ├── routers.ts            # tRPC路由
│   ├── db.ts                 # 数据库查询
│   ├── payment-systems.ts    # 支付系统集成
│   └── _core/                # 核心功能
├── drizzle/                   # 数据库Schema
│   └── schema.ts             # 数据库表定义
├── shared/                    # 共享代码
├── storage/                   # S3存储配置
├── docker-compose.yml         # Docker Compose配置
├── Dockerfile                 # Docker镜像配置
├── nginx.conf                 # Nginx配置
├── deploy.sh                  # 一键部署脚本
├── init-db.sql               # 数据库初始化脚本
├── seed-data.mjs             # 种子数据脚本
├── package.json              # 项目依赖
├── DEPLOYMENT.md             # 详细部署文档
├── ENV_VARIABLES.md          # 环境变量说明
├── README.md                 # 项目说明
└── AUTH_PAGES_GUIDE.md       # 认证页面说明
```

## 🚀 快速开始

### 方式一：Docker部署（推荐）

1. **解压部署包**
```bash
tar -xzf gamevault-deployment-package.tar.gz
cd russian_game_shop
```

2. **配置环境变量**
```bash
# 创建.env文件
nano .env
```

参考 `ENV_VARIABLES.md` 填写必要的配置。

3. **运行部署脚本**
```bash
chmod +x deploy.sh
./deploy.sh
```

4. **访问网站**
```
http://localhost
```

### 方式二：手动部署

详细步骤请参考 `DEPLOYMENT.md` 文档。

## 📋 部署前检查清单

### 必需准备

- [ ] 服务器（2核CPU，4GB RAM，20GB存储）
- [ ] 静态IP地址
- [ ] 域名（推荐）
- [ ] SSL证书（Let's Encrypt免费）
- [ ] MySQL 8.0+ 数据库
- [ ] Node.js 22+ 环境

### 支付系统账号

- [ ] ЮKassa商户账号和API密钥
- [ ] Robokassa商户账号和密码
- [ ] CloudPayments商户账号和API密钥

### 环境变量配置

- [ ] DATABASE_URL（数据库连接）
- [ ] JWT_SECRET（会话密钥）
- [ ] 支付系统凭证
- [ ] 网站信息（标题、Logo）

## 🔧 配置说明

### 环境变量

创建 `.env` 文件并配置以下变量：

```bash
# 数据库
DATABASE_URL=mysql://user:password@host:3306/database

# JWT密钥（生成方法: openssl rand -base64 32）
JWT_SECRET=your-random-secret-key

# 服务器
PORT=3000
NODE_ENV=production

# 支付系统
YUKASSA_SHOP_ID=your-shop-id
YUKASSA_SECRET_KEY=your-secret-key
ROBOKASSA_MERCHANT_LOGIN=your-login
ROBOKASSA_PASSWORD_1=password1
ROBOKASSA_PASSWORD_2=password2
CLOUDPAYMENTS_PUBLIC_ID=your-public-id
CLOUDPAYMENTS_API_SECRET=your-secret
```

完整配置说明请查看 `ENV_VARIABLES.md`。

### Docker配置

如果使用Docker部署，还需要配置：

```bash
# Docker数据库配置
DB_ROOT_PASSWORD=rootpassword
DB_USER=gamevault
DB_PASSWORD=mypassword
```

## 📚 文档索引

| 文档 | 说明 |
|------|------|
| `DEPLOYMENT.md` | 完整部署指南（推荐阅读） |
| `ENV_VARIABLES.md` | 环境变量配置说明 |
| `README.md` | 项目功能说明 |
| `AUTH_PAGES_GUIDE.md` | 认证系统说明 |
| `docker-compose.yml` | Docker编排配置 |
| `nginx.conf` | Nginx反向代理配置 |

## 🔒 安全建议

1. **更改默认密码**
   - 数据库密码
   - JWT密钥
   - 管理员密码

2. **启用HTTPS**
   - 获取SSL证书
   - 配置Nginx HTTPS

3. **配置防火墙**
```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

4. **定期备份**
   - 数据库备份
   - 文件备份

## 🐛 常见问题

### 数据库连接失败
检查DATABASE_URL配置和MySQL服务状态。

### 支付回调失败
确认回调URL配置正确，服务器可接收外部请求。

### 静态文件404
运行 `pnpm run build` 重新构建。

### 端口冲突
修改 `.env` 中的 PORT 变量。

详细故障排查请参考 `DEPLOYMENT.md`。

## 📞 技术支持

**企业信息**
- 名称: PERENNIALGRACE TRADING LIMITED
- 地址: FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG
- 电话: +852 67225983
- 邮箱: binbin6785023@gmail.com

## 📝 版本信息

- **版本**: 1.0.0
- **发布日期**: 2025-11-04
- **Node.js**: 22+
- **数据库**: MySQL 8.0+

## ⚖️ 法律合规

本系统完全符合俄罗斯联邦法律要求：

✅ 静态IP地址托管  
✅ 付费主机  
✅ 俄语界面  
✅ 企业法人信息展示  
✅ 客户注册表单  
✅ 服务价格展示  
✅ 支付方式说明  
✅ 退货政策  
✅ 隐私政策  
✅ 用户协议/公开要约  
✅ 支付安全措施  

## 📄 许可证

© 2025 PERENNIALGRACE TRADING LIMITED. All rights reserved.

---

**祝您部署顺利！**

如有任何问题，请参考 `DEPLOYMENT.md` 或联系技术支持。
