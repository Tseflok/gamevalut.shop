# GameVault 宝塔面板部署指南

**域名**: gamevalut.shop  
**服务器IP**: 3.23.126.126  
**部署方式**: 宝塔Docker管理器  
**数据库**: Docker内置MySQL

---

## 第一步：域名DNS配置

### 1.1 登录域名注册商

登录您购买 gamevalut.shop 的域名注册商控制面板。

### 1.2 添加DNS记录

添加以下两条A记录：

```
类型: A
主机记录: @
记录值: 3.23.126.126
TTL: 600（或默认）

类型: A
主机记录: www
记录值: 3.23.126.126
TTL: 600（或默认）
```

### 1.3 验证DNS生效

在本地电脑打开命令行，执行：

```bash
ping gamevalut.shop
ping www.gamevalut.shop
```

如果返回 `3.23.126.126`，说明DNS已生效。通常需要10分钟到2小时。

---

## 第二步：宝塔面板安装Docker

### 2.1 登录宝塔面板

浏览器访问：`http://3.23.126.126:8888`

输入您的宝塔账号和密码登录。

### 2.2 安装Docker管理器

1. 点击左侧菜单 **"软件商店"**
2. 搜索 **"Docker管理器"**
3. 点击 **"安装"**
4. 等待安装完成（约2-5分钟）

### 2.3 安装Docker Compose

1. 点击左侧菜单 **"Docker"**
2. 点击顶部 **"设置"**
3. 找到 **"Docker Compose"** 选项
4. 点击 **"安装"** 或确认已安装

---

## 第三步：上传项目文件

### 3.1 创建项目目录

1. 点击宝塔左侧菜单 **"文件"**
2. 进入 `/www/wwwroot/` 目录
3. 点击 **"新建目录"**，输入 `gamevalut.shop`
4. 进入新创建的 `gamevalut.shop` 目录

### 3.2 上传部署包

1. 点击 **"上传"** 按钮
2. 选择 `gamevault-baota-deployment.tar.gz` 文件上传
3. 等待上传完成

### 3.3 解压文件

1. 右键点击 `gamevault-baota-deployment.tar.gz`
2. 选择 **"解压"**
3. 解压到当前目录
4. 解压完成后，删除压缩包（可选）

### 3.4 验证文件结构

确保 `/www/wwwroot/gamevalut.shop/` 目录下有以下文件：

```
gamevalut.shop/
├── docker-compose.yml
├── Dockerfile
├── .env.gamevalut
├── package.json
├── client/
├── server/
├── drizzle/
└── ...其他文件
```

---

## 第四步：配置环境变量

### 4.1 重命名环境变量文件

1. 在宝塔文件管理器中，找到 `.env.gamevalut` 文件
2. 右键点击，选择 **"重命名"**
3. 改名为 `.env`

### 4.2 编辑环境变量

1. 右键点击 `.env` 文件
2. 选择 **"编辑"**
3. 修改以下内容：

```bash
# 数据库密码（请修改为强密码）
DATABASE_URL=mysql://root:YourSecurePassword123!@db:3306/gamevault

# JWT密钥（已自动生成，无需修改）
JWT_SECRET=（保持自动生成的值）

# 域名配置
VITE_FRONTEND_URL=https://gamevalut.shop

# 其他配置保持默认即可
```

4. 点击 **"保存"**

**重要**：请将 `YourSecurePassword123!` 替换为您自己的强密码！

---

## 第五步：启动Docker服务

### 5.1 使用宝塔Docker管理器

1. 点击宝塔左侧菜单 **"Docker"**
2. 点击 **"容器"** 标签
3. 点击 **"添加容器"**

### 5.2 使用Docker Compose启动

**方式A：通过宝塔终端（推荐）**

1. 点击宝塔左侧菜单 **"终端"**
2. 输入以下命令：

```bash
# 进入项目目录
cd /www/wwwroot/gamevalut.shop

# 启动服务
docker-compose up -d --build

# 查看启动日志
docker-compose logs -f
```

3. 等待构建完成（首次约5-10分钟）
4. 看到 "Server running on http://localhost:3000" 表示成功
5. 按 `Ctrl+C` 退出日志查看

**方式B：通过宝塔Docker管理器**

1. 点击 **"Docker"** → **"Compose模板"**
2. 点击 **"添加模板"**
3. 模板名称：`GameVault`
4. 模板内容：复制 `docker-compose.yml` 的全部内容
5. 工作目录：`/www/wwwroot/gamevalut.shop`
6. 点击 **"确定"**
7. 点击 **"启动"**

---

## 第六步：初始化数据库

### 6.1 进入应用容器

在宝塔终端中执行：

```bash
cd /www/wwwroot/gamevalut.shop

# 进入应用容器
docker-compose exec app sh
```

### 6.2 运行数据库迁移

在容器内执行：

```bash
# 推送数据库结构
pnpm db:push

# 运行种子数据（添加示例产品）
node seed-data.mjs
```

### 6.3 退出容器

```bash
exit
```

---

## 第七步：配置Nginx反向代理

### 7.1 添加网站

1. 点击宝塔左侧菜单 **"网站"**
2. 点击 **"添加站点"**
3. 填写信息：
   - 域名：`gamevalut.shop` 和 `www.gamevalut.shop`（用逗号分隔）
   - 根目录：`/www/wwwroot/gamevalut.shop`（随意，不会使用）
   - PHP版本：选择 **"纯静态"**
4. 点击 **"提交"**

### 7.2 配置反向代理

1. 在网站列表中找到 `gamevalut.shop`
2. 点击 **"设置"**
3. 点击左侧 **"反向代理"**
4. 点击 **"添加反向代理"**
5. 填写信息：
   - 代理名称：`GameVault`
   - 目标URL：`http://127.0.0.1:3000`
   - 发送域名：`$host`
   - 内容替换：留空
6. 点击 **"提交"**

### 7.3 修改Nginx配置（可选优化）

1. 在网站设置中，点击 **"配置文件"**
2. 在 `location /` 块中添加以下内容：

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    
    # WebSocket支持
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    
    # 超时设置
    proxy_connect_timeout 60s;
    proxy_send_timeout 60s;
    proxy_read_timeout 60s;
}
```

3. 点击 **"保存"**

---

## 第八步：配置SSL证书（HTTPS）

### 8.1 申请Let's Encrypt免费证书

1. 在网站设置中，点击 **"SSL"**
2. 选择 **"Let's Encrypt"**
3. 勾选 `gamevalut.shop` 和 `www.gamevalut.shop`
4. 填写邮箱地址
5. 点击 **"申请"**
6. 等待申请完成（约30秒）

### 8.2 强制HTTPS

1. 在SSL页面，找到 **"强制HTTPS"**
2. 点击开关，启用强制HTTPS
3. 现在访问 `http://gamevalut.shop` 会自动跳转到 `https://gamevalut.shop`

---

## 第九步：配置防火墙和安全组

### 9.1 宝塔防火墙

1. 点击宝塔左侧菜单 **"安全"**
2. 确保以下端口已开放：
   - `80` (HTTP)
   - `443` (HTTPS)
   - `8888` (宝塔面板)
   - `22` (SSH，如需要)

### 9.2 AWS安全组配置

1. 登录AWS控制台
2. 进入 **EC2** → **安全组**
3. 找到您的实例使用的安全组
4. 点击 **"编辑入站规则"**
5. 添加以下规则：

```
类型: HTTP
协议: TCP
端口: 80
源: 0.0.0.0/0, ::/0

类型: HTTPS
协议: TCP
端口: 443
源: 0.0.0.0/0, ::/0

类型: 自定义TCP
协议: TCP
端口: 8888
源: 您的IP地址（宝塔面板访问）
```

6. 点击 **"保存规则"**

---

## 第十步：验证部署

### 10.1 访问网站

在浏览器中打开：

- https://gamevalut.shop
- https://www.gamevalut.shop

### 10.2 检查功能

- [ ] 首页正常显示
- [ ] 产品列表可以浏览
- [ ] 用户可以注册登录
- [ ] 购物车功能正常
- [ ] 所有法律页面可访问（页脚链接）
- [ ] 管理员后台可访问（/admin）

### 10.3 查看服务状态

在宝塔终端中：

```bash
cd /www/wwwroot/gamevalut.shop

# 查看容器状态
docker-compose ps

# 应该看到3个容器都是 "Up" 状态
```

---

## 常用运维命令

### 查看日志

```bash
cd /www/wwwroot/gamevalut.shop

# 查看所有日志
docker-compose logs -f

# 查看应用日志
docker-compose logs app

# 查看数据库日志
docker-compose logs db
```

### 重启服务

```bash
cd /www/wwwroot/gamevalut.shop

# 重启所有服务
docker-compose restart

# 重启单个服务
docker-compose restart app
```

### 停止/启动服务

```bash
cd /www/wwwroot/gamevalut.shop

# 停止服务
docker-compose down

# 启动服务
docker-compose up -d

# 重新构建并启动
docker-compose up -d --build
```

### 备份数据库

```bash
cd /www/wwwroot/gamevalut.shop

# 备份数据库
docker-compose exec db mysqldump -u root -p gamevault > backup_$(date +%Y%m%d).sql

# 输入数据库密码（您在.env中设置的密码）
```

### 更新代码

```bash
cd /www/wwwroot/gamevalut.shop

# 停止服务
docker-compose down

# 上传新的代码文件（通过宝塔文件管理器）

# 重新构建并启动
docker-compose up -d --build
```

---

## 配置NAPS支付系统

当您获得NAPS商户号后：

### 1. 生成RSA密钥对

在宝塔终端中执行：

```bash
cd /www/wwwroot/gamevalut.shop

# 生成私钥
openssl genrsa -out private_key.pem 2048

# 转换为PKCS8格式
openssl pkcs8 -topk8 -inform PEM -in private_key.pem -outform PEM -nocrypt -out private_key_pkcs8.pem

# 生成公钥
openssl rsa -in private_key.pem -pubout -out public_key.pem

# 查看私钥（复制内容）
cat private_key_pkcs8.pem
```

### 2. 配置环境变量

1. 在宝塔文件管理器中编辑 `.env` 文件
2. 填写NAPS配置：

```bash
NAPS_MER_CODE=您的商户号
NAPS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
[粘贴您的私钥内容]
-----END PRIVATE KEY-----"
NAPS_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----
[粘贴NAPS平台公钥]
-----END PUBLIC KEY-----"
NAPS_API_URL=https://api.naps.com/api
```

3. 保存文件

### 3. 重启服务

```bash
cd /www/wwwroot/gamevalut.shop
docker-compose restart app
```

---

## 故障排查

### 问题1：网站无法访问

**检查步骤：**

```bash
# 1. 检查容器状态
docker-compose ps

# 2. 查看应用日志
docker-compose logs app

# 3. 测试本地访问
curl http://localhost:3000

# 4. 检查Nginx配置
# 在宝塔面板 → 网站 → 设置 → 配置文件
```

### 问题2：数据库连接失败

```bash
# 1. 检查数据库容器
docker-compose ps db

# 2. 查看数据库日志
docker-compose logs db

# 3. 进入数据库测试
docker-compose exec db mysql -u root -p
# 输入密码后应该能进入MySQL
```

### 问题3：SSL证书申请失败

**可能原因：**
- DNS未生效
- 80端口被占用
- 域名解析错误

**解决方案：**
1. 等待DNS完全生效（最多48小时）
2. 确保80端口开放
3. 使用 `ping gamevalut.shop` 验证解析

### 问题4：Docker构建失败

```bash
# 清理Docker缓存
docker system prune -a

# 重新构建
cd /www/wwwroot/gamevalut.shop
docker-compose build --no-cache
docker-compose up -d
```

---

## 性能优化建议

### 1. 启用Gzip压缩

在宝塔网站设置 → 配置文件中，确保有以下配置：

```nginx
gzip on;
gzip_vary on;
gzip_proxied any;
gzip_comp_level 6;
gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss;
```

### 2. 配置CDN（可选）

推荐使用：
- Cloudflare（免费，支持全球加速）
- 阿里云CDN
- 腾讯云CDN

### 3. 数据库优化

定期优化数据库表：

```bash
docker-compose exec db mysql -u root -p

# 在MySQL中执行
USE gamevault;
OPTIMIZE TABLE products, orders, users, cartItems;
```

---

## 监控和日志

### 设置定时任务

1. 点击宝塔左侧菜单 **"计划任务"**
2. 添加以下任务：

**任务1：每天备份数据库**
- 任务类型：Shell脚本
- 任务名称：备份GameVault数据库
- 执行周期：每天 凌晨2点
- 脚本内容：
```bash
cd /www/wwwroot/gamevalut.shop
docker-compose exec -T db mysqldump -u root -pYourSecurePassword123! gamevault > /www/backup/gamevault_$(date +\%Y\%m\%d).sql
```

**任务2：清理旧日志**
- 任务类型：Shell脚本
- 任务名称：清理Docker日志
- 执行周期：每周 周日凌晨3点
- 脚本内容：
```bash
docker system prune -f
```

---

## 下一步

部署完成后，您可以：

1. **添加管理员账号**
   - 登录网站
   - 使用OAuth登录
   - 在数据库中将用户角色改为 `admin`

2. **添加产品**
   - 访问 https://gamevalut.shop/admin
   - 使用管理员账号登录
   - 添加游戏点卡和虚拟服务产品

3. **配置支付系统**
   - 获取NAPS商户号
   - 按照上面的步骤配置密钥

4. **监控网站运行**
   - 定期查看宝塔监控面板
   - 检查Docker容器状态
   - 查看访问日志

---

## 技术支持

**企业联系方式**：
- 公司：PERENNIALGRACE TRADING LIMITED
- 地址：FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG
- 电话：+852 67225983
- 邮箱：binbin6785023@gmail.com

**遇到问题请提供**：
1. 错误截图
2. `docker-compose logs` 输出
3. `docker-compose ps` 输出
4. 浏览器控制台错误信息

---

© 2025 PERENNIALGRACE TRADING LIMITED. All rights reserved.
