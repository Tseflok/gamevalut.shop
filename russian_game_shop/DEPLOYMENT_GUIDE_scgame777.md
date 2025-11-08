# GameVault 部署指南 - scgame777.com

## 一、服务器配置建议

### 推荐配置

**最低配置**（适合测试/小流量）：
- CPU: 2核
- 内存: 4GB
- 硬盘: 40GB SSD
- 带宽: 5Mbps
- 操作系统: Ubuntu 22.04 LTS

**推荐配置**（适合生产环境）：
- CPU: 4核
- 内存: 8GB
- 硬盘: 80GB SSD
- 带宽: 10Mbps
- 操作系统: Ubuntu 22.04 LTS

**高性能配置**（适合大流量）：
- CPU: 8核
- 内存: 16GB
- 硬盘: 160GB SSD
- 带宽: 20Mbps
- 操作系统: Ubuntu 22.04 LTS

### 服务器提供商推荐

**俄罗斯本地服务器**（推荐，符合法律要求）：
- Selectel (https://selectel.ru)
- Timeweb (https://timeweb.com)
- REG.RU (https://www.reg.ru)

**国际服务器**：
- DigitalOcean
- Vultr
- Linode
- AWS

**重要**：根据俄罗斯法律要求，网站必须有静态IP地址并托管在付费主机上。

---

## 二、域名DNS配置

### 1. 添加A记录

登录您的域名注册商控制面板，添加以下DNS记录：

```
类型: A
主机记录: @
记录值: [您的服务器IP地址]
TTL: 600

类型: A
主机记录: www
记录值: [您的服务器IP地址]
TTL: 600
```

### 2. 验证DNS生效

```bash
# 检查DNS是否生效
ping scgame777.com
ping www.scgame777.com

# 或使用nslookup
nslookup scgame777.com
```

DNS生效通常需要10分钟到48小时。

---

## 三、服务器初始化

### 1. 连接到服务器

```bash
# 使用SSH连接
ssh root@[您的服务器IP]
```

### 2. 更新系统

```bash
# 更新软件包列表
apt update

# 升级已安装的软件包
apt upgrade -y

# 安装基础工具
apt install -y curl wget git vim ufw
```

### 3. 配置防火墙

```bash
# 允许SSH
ufw allow 22/tcp

# 允许HTTP
ufw allow 80/tcp

# 允许HTTPS
ufw allow 443/tcp

# 启用防火墙
ufw enable

# 查看状态
ufw status
```

### 4. 创建非root用户（推荐）

```bash
# 创建新用户
adduser gamevault

# 添加sudo权限
usermod -aG sudo gamevault

# 切换到新用户
su - gamevault
```

---

## 四、Docker一键部署

### 1. 安装Docker

```bash
# 安装Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 启动Docker服务
sudo systemctl start docker
sudo systemctl enable docker

# 验证安装
docker --version
docker compose version

# 将当前用户添加到docker组（避免每次使用sudo）
sudo usermod -aG docker $USER

# 重新登录以使组权限生效
exit
# 重新SSH连接
```

### 2. 上传项目文件

**方式一：使用SCP上传**

在您的本地电脑上执行：

```bash
# 解压部署包
tar -xzf gamevault-deployment-package-v2.tar.gz

# 上传到服务器
scp -r russian_game_shop root@[服务器IP]:/home/gamevault/
```

**方式二：直接在服务器上下载**

```bash
# 创建项目目录
mkdir -p /home/gamevault/russian_game_shop
cd /home/gamevault

# 如果您将压缩包上传到某个URL，可以直接下载
# wget https://your-url.com/gamevault-deployment-package-v2.tar.gz
# tar -xzf gamevault-deployment-package-v2.tar.gz

# 或者使用上传的文件
```

### 3. 配置环境变量

```bash
cd /home/gamevault/russian_game_shop

# 复制环境变量模板
cp .env.example .env

# 编辑环境变量
nano .env
```

**必须配置的环境变量**：

```bash
# 数据库配置
DATABASE_URL=mysql://root:your_secure_password@db:3306/gamevault

# JWT密钥（生成随机字符串）
JWT_SECRET=$(openssl rand -base64 32)

# 应用配置
VITE_APP_TITLE=GameVault
VITE_APP_LOGO=https://scgame777.com/logo.png
VITE_FRONTEND_URL=https://scgame777.com

# NAPS支付配置（暂时留空，获得商户号后填写）
NAPS_MER_CODE=
NAPS_PRIVATE_KEY=
NAPS_PUBLIC_KEY=
NAPS_API_URL=https://domainname/api/sandbox

# OAuth配置（如果使用Manus OAuth）
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/oauth
VITE_APP_ID=your_app_id
```

**保存并退出**：按 `Ctrl+X`，然后按 `Y`，最后按 `Enter`

### 4. 修改Docker配置

```bash
# 编辑docker-compose.yml
nano docker-compose.yml
```

找到并修改域名相关配置：

```yaml
services:
  nginx:
    environment:
      - DOMAIN=scgame777.com
```

### 5. 启动服务

```bash
# 构建并启动所有服务
docker compose up -d

# 查看服务状态
docker compose ps

# 查看日志
docker compose logs -f
```

### 6. 初始化数据库

```bash
# 进入应用容器
docker compose exec app bash

# 运行数据库迁移
pnpm db:push

# 运行种子数据（可选）
node seed-data.mjs

# 退出容器
exit
```

### 7. 验证部署

```bash
# 检查服务是否运行
curl http://localhost:3000

# 检查Nginx是否运行
curl http://localhost:80
```

---

## 五、SSL证书配置（HTTPS）

### 使用Let's Encrypt免费SSL证书

```bash
# 安装Certbot
sudo apt install -y certbot python3-certbot-nginx

# 停止Nginx容器（临时）
docker compose stop nginx

# 获取SSL证书
sudo certbot certonly --standalone -d scgame777.com -d www.scgame777.com

# 证书文件位置：
# /etc/letsencrypt/live/scgame777.com/fullchain.pem
# /etc/letsencrypt/live/scgame777.com/privkey.pem
```

### 配置Nginx使用SSL

```bash
# 编辑Nginx配置
nano nginx.conf
```

添加SSL配置：

```nginx
server {
    listen 80;
    server_name scgame777.com www.scgame777.com;
    
    # 重定向到HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name scgame777.com www.scgame777.com;

    ssl_certificate /etc/letsencrypt/live/scgame777.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/scgame777.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # 其他配置...
}
```

### 更新docker-compose.yml挂载证书

```yaml
services:
  nginx:
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - /etc/letsencrypt:/etc/letsencrypt:ro
```

### 重启服务

```bash
# 重启Nginx
docker compose restart nginx
```

### 设置证书自动续期

```bash
# 测试自动续期
sudo certbot renew --dry-run

# 添加定时任务
sudo crontab -e

# 添加以下行（每天凌晨2点检查并续期）
0 2 * * * certbot renew --quiet --post-hook "docker compose -f /home/gamevault/russian_game_shop/docker-compose.yml restart nginx"
```

---

## 六、验证网站运行

### 1. 访问网站

在浏览器中打开：
- http://scgame777.com
- https://scgame777.com

### 2. 检查功能

- [ ] 首页正常显示
- [ ] 产品列表可以浏览
- [ ] 用户可以注册登录
- [ ] 购物车功能正常
- [ ] 所有法律页面可访问
- [ ] 管理员后台可访问

### 3. 检查日志

```bash
# 查看应用日志
docker compose logs app

# 查看Nginx日志
docker compose logs nginx

# 查看数据库日志
docker compose logs db

# 实时查看所有日志
docker compose logs -f
```

---

## 七、常用运维命令

### 启动/停止服务

```bash
# 启动所有服务
docker compose up -d

# 停止所有服务
docker compose down

# 重启所有服务
docker compose restart

# 重启单个服务
docker compose restart app
docker compose restart nginx
```

### 查看状态

```bash
# 查看运行状态
docker compose ps

# 查看资源使用
docker stats

# 查看磁盘使用
df -h
```

### 备份数据

```bash
# 备份数据库
docker compose exec db mysqldump -u root -p gamevault > backup_$(date +%Y%m%d).sql

# 备份整个项目
tar -czf backup_$(date +%Y%m%d).tar.gz /home/gamevault/russian_game_shop
```

### 更新代码

```bash
# 停止服务
docker compose down

# 拉取新代码或替换文件
# ...

# 重新构建并启动
docker compose up -d --build
```

---

## 八、配置NAPS支付

当您获得NAPS商户号后：

### 1. 生成RSA密钥对

```bash
# 生成私钥
openssl genrsa -out private_key.pem 2048

# 转换为PKCS8格式
openssl pkcs8 -topk8 -inform PEM -in private_key.pem -outform PEM -nocrypt -out private_key_pkcs8.pem

# 生成公钥
openssl rsa -in private_key.pem -pubout -out public_key.pem

# 查看私钥内容（复制到环境变量）
cat private_key_pkcs8.pem
```

### 2. 更新环境变量

```bash
nano .env
```

填写NAPS配置：

```bash
NAPS_MER_CODE=your_merchant_code
NAPS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
[您的私钥内容]
-----END PRIVATE KEY-----"
NAPS_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----
[NAPS平台公钥]
-----END PUBLIC KEY-----"
NAPS_API_URL=https://api.naps.com/api
```

### 3. 重启服务

```bash
docker compose restart app
```

---

## 九、监控和日志

### 设置日志轮转

```bash
# 创建日志轮转配置
sudo nano /etc/logrotate.d/docker-compose

# 添加以下内容
/home/gamevault/russian_game_shop/logs/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 gamevault gamevault
    sharedscripts
}
```

### 监控脚本

```bash
# 创建监控脚本
nano /home/gamevault/monitor.sh
```

```bash
#!/bin/bash
# 检查服务是否运行
if ! docker compose ps | grep -q "Up"; then
    echo "服务异常，正在重启..."
    docker compose restart
    # 发送告警邮件或通知
fi
```

```bash
# 添加执行权限
chmod +x /home/gamevault/monitor.sh

# 添加到定时任务（每5分钟检查一次）
crontab -e
*/5 * * * * /home/gamevault/monitor.sh
```

---

## 十、故障排查

### 问题1：无法访问网站

```bash
# 检查防火墙
sudo ufw status

# 检查Nginx是否运行
docker compose ps nginx

# 检查Nginx日志
docker compose logs nginx

# 检查端口占用
sudo netstat -tulpn | grep :80
sudo netstat -tulpn | grep :443
```

### 问题2：数据库连接失败

```bash
# 检查数据库是否运行
docker compose ps db

# 检查数据库日志
docker compose logs db

# 进入数据库容器
docker compose exec db mysql -u root -p
```

### 问题3：应用启动失败

```bash
# 查看应用日志
docker compose logs app

# 检查环境变量
docker compose exec app env

# 重新构建
docker compose up -d --build app
```

---

## 十一、性能优化

### 1. 启用Gzip压缩

已在nginx.conf中配置。

### 2. 配置CDN（可选）

推荐使用：
- Cloudflare（免费）
- 阿里云CDN
- 腾讯云CDN

### 3. 数据库优化

```bash
# 进入数据库容器
docker compose exec db mysql -u root -p

# 优化表
OPTIMIZE TABLE products, orders, users;

# 添加索引（如果需要）
CREATE INDEX idx_product_category ON products(categoryId);
```

---

## 十二、安全加固

### 1. 修改SSH端口

```bash
sudo nano /etc/ssh/sshd_config
# 修改 Port 22 为其他端口，如 Port 2222
sudo systemctl restart sshd

# 更新防火墙
sudo ufw allow 2222/tcp
sudo ufw delete allow 22/tcp
```

### 2. 禁用root登录

```bash
sudo nano /etc/ssh/sshd_config
# 设置 PermitRootLogin no
sudo systemctl restart sshd
```

### 3. 安装Fail2ban

```bash
sudo apt install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

---

## 十三、联系支持

如遇到问题，请提供以下信息：

1. 错误日志：`docker compose logs`
2. 服务状态：`docker compose ps`
3. 系统信息：`uname -a`
4. Docker版本：`docker --version`

**企业联系方式**：
- 电话: +852 67225983
- 邮箱: binbin6785023@gmail.com

---

## 快速部署命令总结

```bash
# 1. 安装Docker
curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh

# 2. 上传并解压项目
cd /home/gamevault
tar -xzf gamevault-deployment-package-v2.tar.gz
cd russian_game_shop

# 3. 配置环境变量
cp .env.example .env
nano .env  # 编辑配置

# 4. 启动服务
docker compose up -d

# 5. 初始化数据库
docker compose exec app pnpm db:push

# 6. 配置SSL（可选）
sudo certbot certonly --standalone -d scgame777.com -d www.scgame777.com
docker compose restart nginx

# 完成！访问 https://scgame777.com
```

---

© 2025 PERENNIALGRACE TRADING LIMITED. All rights reserved.
