# 服务器部署修复指南

## 问题诊断

您的解压命令使用了错误的参数：
```bash
sudo tar -xzf /tmp/gamevault.tar.gz -C russian_game_shop --strip-components=2
```

`--strip-components=2` 删除了前两层目录，导致项目结构被破坏。

## 立即修复步骤

### 1. 清理错误的部署

```bash
# 停止并删除可能存在的容器
cd /var/www/gamevault
sudo docker-compose down 2>/dev/null || true

# 删除错误的目录
sudo rm -rf russian_game_shop

# 创建新目录
sudo mkdir -p russian_game_shop
```

### 2. 正确解压项目文件

```bash
# 方式一：直接解压到当前目录（推荐）
cd /var/www/gamevault
sudo tar -xzf /tmp/gamevault.tar.gz

# 这会创建 russian_game_shop 目录，包含完整的项目结构

# 方式二：如果压缩包中已包含 russian_game_shop 目录
cd /var/www/gamevault
sudo tar -xzf /tmp/gamevault.tar.gz --strip-components=1

# 方式三：解压后移动
cd /tmp
sudo tar -xzf gamevault.tar.gz
sudo mv russian_game_shop /var/www/gamevault/
```

### 3. 验证项目结构

```bash
cd /var/www/gamevault/russian_game_shop

# 检查必要的文件是否存在
ls -la

# 应该看到以下文件/目录：
# - package.json
# - docker-compose.yml
# - Dockerfile
# - .env.example
# - client/
# - server/
# - drizzle/
# - patches/
```

### 4. 配置环境变量

```bash
cd /var/www/gamevault/russian_game_shop

# 复制环境变量模板
sudo cp .env.example .env

# 编辑环境变量
sudo nano .env
```

**必须修改的配置：**

```bash
# 数据库配置
DATABASE_URL=mysql://root:YOUR_SECURE_PASSWORD@db:3306/gamevault

# 生成JWT密钥
JWT_SECRET=$(openssl rand -base64 32)

# 应用配置
VITE_APP_TITLE=GameVault
VITE_FRONTEND_URL=https://scgame777.com

# 如果端口80被占用，修改docker-compose.yml中的端口
# 或停止占用80端口的nginx容器
```

### 5. 处理端口冲突

您的服务器上已有nginx运行在80端口：

**选项A：停止现有nginx（如果不需要）**
```bash
sudo docker stop nginx
sudo docker rm nginx
```

**选项B：修改GameVault使用其他端口**
```bash
cd /var/www/gamevault/russian_game_shop
sudo nano docker-compose.yml

# 找到 nginx 服务，修改端口映射
# 将 "80:80" 改为 "8080:80"
# 将 "443:443" 改为 "8443:443"
```

**选项C：配置反向代理（推荐）**
```bash
# 使用现有nginx作为反向代理
# 编辑现有nginx配置
sudo docker exec -it nginx bash
# 在容器内添加反向代理配置
```

### 6. 启动服务

```bash
cd /var/www/gamevault/russian_game_shop

# 构建并启动
sudo docker-compose up -d --build

# 查看启动日志
sudo docker-compose logs -f

# 等待所有服务启动完成（约1-2分钟）
# 按 Ctrl+C 退出日志查看
```

### 7. 初始化数据库

```bash
# 进入应用容器
sudo docker-compose exec app sh

# 运行数据库迁移
pnpm db:push

# 运行种子数据（可选）
node seed-data.mjs

# 退出容器
exit
```

### 8. 验证部署

```bash
# 检查服务状态
sudo docker-compose ps

# 所有服务应该显示 "Up"

# 测试应用
curl http://localhost:3000

# 如果使用8080端口
curl http://localhost:8080
```

## 完整的一键修复脚本

将以下内容保存为 `fix_deploy.sh`：

```bash
#!/bin/bash

echo "=== GameVault 部署修复脚本 ==="

# 设置变量
INSTALL_DIR="/var/www/gamevault"
PROJECT_DIR="$INSTALL_DIR/russian_game_shop"
ARCHIVE_PATH="/tmp/gamevault-fixed-deployment.tar.gz"

# 检查压缩包是否存在
if [ ! -f "$ARCHIVE_PATH" ]; then
    echo "错误: 找不到部署包 $ARCHIVE_PATH"
    echo "请先上传 gamevault-fixed-deployment.tar.gz 到 /tmp 目录"
    exit 1
fi

# 停止现有服务
echo "停止现有服务..."
cd "$PROJECT_DIR" 2>/dev/null && sudo docker-compose down 2>/dev/null || true

# 清理旧文件
echo "清理旧文件..."
sudo rm -rf "$PROJECT_DIR"
sudo mkdir -p "$INSTALL_DIR"

# 解压新文件
echo "解压项目文件..."
cd "$INSTALL_DIR"
sudo tar -xzf "$ARCHIVE_PATH"

# 检查解压结果
if [ ! -d "$PROJECT_DIR" ]; then
    echo "错误: 解压后找不到项目目录"
    echo "尝试查找..."
    ls -la "$INSTALL_DIR"
    exit 1
fi

cd "$PROJECT_DIR"

# 检查必要文件
echo "检查项目文件..."
REQUIRED_FILES=("package.json" "docker-compose.yml" "Dockerfile")
for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo "错误: 缺少必要文件 $file"
        echo "当前目录内容:"
        ls -la
        exit 1
    fi
done

echo "✓ 项目文件完整"

# 配置环境变量
if [ ! -f ".env" ]; then
    echo "创建环境变量文件..."
    sudo cp .env.example .env
    
    # 生成随机JWT密钥
    JWT_SECRET=$(openssl rand -base64 32)
    sudo sed -i "s|JWT_SECRET=.*|JWT_SECRET=$JWT_SECRET|" .env
    sudo sed -i "s|VITE_FRONTEND_URL=.*|VITE_FRONTEND_URL=https://scgame777.com|" .env
    
    echo "✓ 环境变量已创建"
    echo "⚠ 请编辑 .env 文件配置数据库密码和其他设置"
    echo "  sudo nano $PROJECT_DIR/.env"
fi

# 检查端口冲突
if sudo netstat -tuln | grep -q ":80 "; then
    echo "⚠ 警告: 端口80已被占用"
    echo "请选择:"
    echo "1. 停止占用80端口的服务"
    echo "2. 修改 docker-compose.yml 使用其他端口（如8080）"
    echo ""
    echo "修改端口命令:"
    echo "  sudo nano $PROJECT_DIR/docker-compose.yml"
    echo "  将 '80:80' 改为 '8080:80'"
fi

echo ""
echo "=== 准备就绪 ==="
echo "下一步:"
echo "1. 编辑环境变量: sudo nano $PROJECT_DIR/.env"
echo "2. 启动服务: cd $PROJECT_DIR && sudo docker-compose up -d --build"
echo "3. 查看日志: sudo docker-compose logs -f"
echo "4. 初始化数据库: sudo docker-compose exec app pnpm db:push"
echo ""
echo "完成！"
```

### 使用修复脚本

```bash
# 1. 上传修复脚本到服务器
# 将上面的脚本内容保存为 fix_deploy.sh

# 2. 添加执行权限
chmod +x fix_deploy.sh

# 3. 运行脚本
sudo ./fix_deploy.sh

# 4. 按照脚本提示完成后续步骤
```

## 常见问题

### Q1: docker-compose 命令找不到

```bash
# 检查docker compose版本
docker compose version

# 如果可用，使用新版命令（没有连字符）
docker compose up -d --build
docker compose ps
docker compose logs -f
```

### Q2: 权限被拒绝

```bash
# 将当前用户添加到docker组
sudo usermod -aG docker $USER

# 重新登录使权限生效
exit
# 重新SSH连接
```

### Q3: 数据库连接失败

```bash
# 检查数据库容器是否运行
sudo docker-compose ps db

# 查看数据库日志
sudo docker-compose logs db

# 进入数据库容器测试
sudo docker-compose exec db mysql -u root -p
```

### Q4: 应用无法访问

```bash
# 检查所有容器状态
sudo docker-compose ps

# 查看应用日志
sudo docker-compose logs app

# 检查防火墙
sudo firewall-cmd --list-all

# 开放端口（如果需要）
sudo firewall-cmd --permanent --add-port=80/tcp
sudo firewall-cmd --permanent --add-port=443/tcp
sudo firewall-cmd --reload
```

## 下一步

部署成功后：

1. **配置域名DNS**
   - A记录: scgame777.com → 服务器IP
   - A记录: www.scgame777.com → 服务器IP

2. **配置SSL证书**
   ```bash
   sudo yum install -y certbot
   sudo certbot certonly --standalone -d scgame777.com -d www.scgame777.com
   ```

3. **配置NAPS支付**
   - 获取商户号后，在网站管理界面配置密钥

## 需要帮助？

如果仍有问题，请提供：
1. 完整的错误日志
2. `sudo docker-compose ps` 输出
3. `ls -la /var/www/gamevault/russian_game_shop` 输出

---

© 2025 PERENNIALGRACE TRADING LIMITED
