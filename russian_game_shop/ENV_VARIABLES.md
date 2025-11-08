# 环境变量配置说明

在部署前，您需要创建 `.env` 文件并配置以下环境变量。

## 必需的环境变量

### 数据库配置
```bash
DATABASE_URL=mysql://username:password@host:3306/database_name
```
- 格式: `mysql://用户名:密码@主机地址:端口/数据库名`
- 示例: `mysql://gamevault:mypassword@localhost:3306/russian_game_shop`

### JWT密钥
```bash
JWT_SECRET=your-very-long-random-secret-key-here
```
- 用于会话管理和token签名
- 建议使用至少32位的随机字符串
- 生成方法: `openssl rand -base64 32`

### 服务器配置
```bash
PORT=3000
NODE_ENV=production
```

## 支付系统配置

### ЮKassa (YooKassa)
```bash
YUKASSA_SHOP_ID=your-shop-id
YUKASSA_SECRET_KEY=your-secret-key
```
- 在 [YooKassa商户后台](https://yookassa.ru/) 获取
- 需要完成商户认证

### Robokassa
```bash
ROBOKASSA_MERCHANT_LOGIN=your-merchant-login
ROBOKASSA_PASSWORD_1=your-password-1
ROBOKASSA_PASSWORD_2=your-password-2
```
- 在 [Robokassa商户后台](https://robokassa.ru/) 获取
- Password 1 用于生成签名，Password 2 用于验证回调

### CloudPayments
```bash
CLOUDPAYMENTS_PUBLIC_ID=your-public-id
CLOUDPAYMENTS_API_SECRET=your-api-secret
```
- 在 [CloudPayments后台](https://cloudpayments.ru/) 获取
- Public ID 用于前端，API Secret 用于后端验证

## 可选的环境变量

### OAuth配置（如果不使用Manus OAuth）
```bash
OAUTH_SERVER_URL=https://your-oauth-server.com
VITE_OAUTH_PORTAL_URL=https://your-oauth-portal.com
VITE_APP_ID=your-app-id
```

### 网站信息
```bash
VITE_APP_TITLE=GameVault - Магазин игровых услуг
VITE_APP_LOGO=https://your-domain.com/logo.png
```
- 也可以通过网站设置界面修改

### 管理员信息
```bash
OWNER_OPEN_ID=your-admin-openid
OWNER_NAME=Admin Name
```
- 第一个注册的用户会自动成为管理员
- 或者手动在数据库中设置用户的 role 为 'admin'

### Docker配置（用于docker-compose）
```bash
DB_ROOT_PASSWORD=root-password
DB_USER=gamevault
DB_PASSWORD=database-password
```

## 完整的 .env 文件示例

```bash
# 数据库
DATABASE_URL=mysql://gamevault:mypassword@db:3306/russian_game_shop

# 服务器
PORT=3000
NODE_ENV=production
JWT_SECRET=your-32-character-random-secret-here

# 支付系统
YUKASSA_SHOP_ID=123456
YUKASSA_SECRET_KEY=live_xxxxxxxxxxxxx
ROBOKASSA_MERCHANT_LOGIN=your-login
ROBOKASSA_PASSWORD_1=password1
ROBOKASSA_PASSWORD_2=password2
CLOUDPAYMENTS_PUBLIC_ID=pk_xxxxxxxxxxxxx
CLOUDPAYMENTS_API_SECRET=xxxxxxxxxxxxx

# Docker数据库配置
DB_ROOT_PASSWORD=rootpassword
DB_USER=gamevault
DB_PASSWORD=mypassword

# 网站信息（可选）
VITE_APP_TITLE=GameVault - Магазин игровых услуг
VITE_APP_LOGO=/logo.png

# 管理员（可选）
OWNER_OPEN_ID=admin-openid
OWNER_NAME=Administrator
```

## 安全建议

1. **永远不要提交 .env 文件到 Git**
   - `.env` 已经在 `.gitignore` 中
   
2. **使用强密码**
   - 数据库密码至少12位
   - JWT密钥至少32位随机字符

3. **定期更换密钥**
   - 建议每3-6个月更换一次JWT密钥
   - 更换支付系统密钥时需要同步更新

4. **生产环境使用HTTPS**
   - 配置SSL证书
   - 启用nginx.conf中的HTTPS配置

5. **限制数据库访问**
   - 不要使用root用户
   - 只授予必要的权限
   - 限制远程访问

## 获取支付系统凭证

### ЮKassa
1. 注册商户账号: https://yookassa.ru/
2. 完成企业认证
3. 在"设置" → "API密钥"中获取Shop ID和Secret Key

### Robokassa
1. 注册商户账号: https://robokassa.ru/
2. 在"技术设置"中设置Result URL和Success URL
3. 获取Merchant Login和两个密码

### CloudPayments
1. 注册商户账号: https://cloudpayments.ru/
2. 在"API"部分获取Public ID
3. 在"安全"部分获取API Secret

## 故障排查

### 数据库连接失败
- 检查DATABASE_URL格式是否正确
- 确认数据库服务已启动
- 检查防火墙设置

### 支付失败
- 检查支付系统凭证是否正确
- 查看支付系统后台的日志
- 确认回调URL配置正确

### JWT错误
- 确保JWT_SECRET已设置
- 不要在运行中更改JWT_SECRET（会导致所有用户登出）
