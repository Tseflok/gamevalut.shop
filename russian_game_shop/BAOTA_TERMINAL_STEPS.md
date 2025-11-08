# 宝塔终端部署详细步骤

**域名**: gamevalut.shop  
**服务器IP**: 3.23.126.126

---

## 方式一：使用宝塔终端（推荐，最简单）

### 第1步：打开宝塔终端

1. 登录宝塔面板：`http://3.23.126.126:8888`
2. 点击左侧菜单 **"终端"**
3. 会打开一个黑色的命令行窗口

### 第2步：进入项目目录

在终端中输入以下命令：

```bash
cd /www/wwwroot/gamevalut.shop
```

按回车键执行。

### 第3步：检查文件是否完整

```bash
ls -la
```

应该看到以下文件：
- docker-compose.yml
- Dockerfile
- .env（或.env.gamevalut）
- package.json
- 其他文件夹（client、server、drizzle等）

### 第4步：重命名环境变量文件（如果需要）

如果看到的是 `.env.gamevalut`，需要重命名：

```bash
mv .env.gamevalut .env
```

### 第5步：编辑环境变量（重要）

```bash
nano .env
```

或者使用宝塔文件管理器编辑更方便：
1. 点击左侧菜单 **"文件"**
2. 进入 `/www/wwwroot/gamevalut.shop`
3. 找到 `.env` 文件
4. 右键点击，选择 **"编辑"**
5. 修改数据库密码：

```bash
# 找到这一行，修改密码
DATABASE_URL=mysql://root:YOUR_STRONG_PASSWORD@db:3306/gamevault
```

将 `YOUR_STRONG_PASSWORD` 改为您自己的强密码，例如：`GameVault2024!Secure`

6. 点击 **"保存"**

### 第6步：启动Docker服务

回到终端，执行：

```bash
docker-compose up -d --build
```

**说明**：
- `docker-compose`：Docker编排工具
- `up`：启动服务
- `-d`：后台运行
- `--build`：构建镜像

**执行过程**：
- 首次运行需要5-10分钟
- 会看到下载镜像、构建应用的过程
- 最后显示类似：
  ```
  Creating gamevalut_db ... done
  Creating gamevalut_app ... done
  ```

### 第7步：查看启动日志

```bash
docker-compose logs -f
```

**看到以下内容表示成功**：
```
gamevalut_app  | Server running on http://localhost:3000
gamevalut_db   | ready for connections
```

按 `Ctrl+C` 退出日志查看（不会停止服务）

### 第8步：检查容器状态

```bash
docker-compose ps
```

应该看到2个容器都是 `Up` 状态：
```
NAME              STATUS
gamevalut_app     Up
gamevalut_db      Up
```

### 第9步：初始化数据库

```bash
# 进入应用容器
docker-compose exec app sh

# 在容器内执行数据库迁移
pnpm db:push

# 添加示例产品（可选）
node seed-data.mjs

# 退出容器
exit
```

### 第10步：测试访问

```bash
curl http://localhost:3000
```

如果返回HTML内容，说明应用运行正常！

---

## 方式二：使用宝塔Docker管理器（图形界面）

如果您的宝塔版本较新，可以尝试这种方式：

### 1. 打开Docker管理器

1. 点击宝塔左侧菜单 **"Docker"**
2. 如果没有这个菜单，说明Docker管理器未安装
3. 去 **"软件商店"** 搜索 **"Docker管理器"** 并安装

### 2. 查看容器列表

1. 点击 **"容器"** 标签
2. 这里会显示所有运行中的容器

### 3. 通过终端启动后查看

由于宝塔Docker管理器对docker-compose支持有限，建议：
1. 先通过终端启动（方式一）
2. 然后在Docker管理器中查看和管理容器

### 4. 容器管理操作

在容器列表中，可以：
- **查看日志**：点击容器名称 → 日志
- **重启容器**：点击 **"重启"** 按钮
- **停止容器**：点击 **"停止"** 按钮
- **进入终端**：点击 **"终端"** 按钮

---

## 常见问题

### Q1: 提示 "docker-compose: command not found"

**解决方案**：使用新版命令

```bash
docker compose up -d --build
```

（注意：`docker compose` 中间是空格，不是连字符）

### Q2: 提示 "permission denied"

**解决方案**：添加sudo

```bash
sudo docker-compose up -d --build
```

或者将当前用户添加到docker组：

```bash
sudo usermod -aG docker $USER
```

然后重新登录SSH。

### Q3: 端口被占用

**检查端口占用**：

```bash
sudo netstat -tuln | grep :3000
```

**解决方案**：
1. 停止占用端口的程序
2. 或修改docker-compose.yml中的端口：

```yaml
app:
  ports:
    - "3001:3000"  # 改为3001端口
```

### Q4: 数据库连接失败

**检查数据库容器**：

```bash
docker-compose logs db
```

**进入数据库测试**：

```bash
docker-compose exec db mysql -u root -p
# 输入您在.env中设置的密码
```

### Q5: 构建失败

**清理Docker缓存**：

```bash
docker system prune -a
```

**重新构建**：

```bash
docker-compose build --no-cache
docker-compose up -d
```

---

## 完整部署命令汇总

```bash
# 1. 进入项目目录
cd /www/wwwroot/gamevalut.shop

# 2. 重命名环境变量文件（如果需要）
mv .env.gamevalut .env

# 3. 编辑环境变量（修改数据库密码）
nano .env
# 或使用宝塔文件管理器编辑

# 4. 启动服务
docker-compose up -d --build

# 5. 查看日志
docker-compose logs -f
# 按Ctrl+C退出

# 6. 检查状态
docker-compose ps

# 7. 初始化数据库
docker-compose exec app sh
pnpm db:push
node seed-data.mjs
exit

# 8. 测试访问
curl http://localhost:3000
```

---

## 下一步：配置Nginx反向代理

完成Docker部署后，继续以下步骤：

### 1. 添加网站

1. 点击宝塔左侧菜单 **"网站"**
2. 点击 **"添加站点"**
3. 填写信息：
   - **域名**：`gamevalut.shop,www.gamevalut.shop`（用逗号分隔）
   - **根目录**：`/www/wwwroot/gamevalut.shop`（随意，不会使用）
   - **FTP**：不创建
   - **数据库**：不创建（已用Docker）
   - **PHP版本**：纯静态
4. 点击 **"提交"**

### 2. 配置反向代理

1. 在网站列表中找到 `gamevalut.shop`
2. 点击 **"设置"**
3. 点击左侧 **"反向代理"**
4. 点击 **"添加反向代理"**
5. 填写信息：
   - **代理名称**：`GameVault`
   - **目标URL**：`http://127.0.0.1:3000`
   - **发送域名**：`$host`
   - **内容替换**：留空
6. 点击 **"提交"**

### 3. 申请SSL证书

1. 在网站设置中，点击 **"SSL"**
2. 选择 **"Let's Encrypt"**
3. 勾选 `gamevalut.shop` 和 `www.gamevalut.shop`
4. 填写邮箱地址
5. 点击 **"申请"**
6. 等待30秒左右

### 4. 强制HTTPS

1. 在SSL页面，找到 **"强制HTTPS"**
2. 点击开关，启用

### 5. 测试访问

在浏览器打开：
- https://gamevalut.shop
- https://www.gamevalut.shop

---

## 运维管理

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

### 停止服务

```bash
cd /www/wwwroot/gamevalut.shop

# 停止服务
docker-compose down

# 启动服务
docker-compose up -d
```

### 更新代码

```bash
cd /www/wwwroot/gamevalut.shop

# 停止服务
docker-compose down

# 上传新代码（通过宝塔文件管理器）

# 重新构建并启动
docker-compose up -d --build
```

### 备份数据库

```bash
cd /www/wwwroot/gamevalut.shop

# 备份数据库
docker-compose exec db mysqldump -u root -p gamevault > backup_$(date +%Y%m%d).sql

# 输入数据库密码
```

---

## 需要帮助？

如遇到问题，请提供：
1. 错误截图
2. `docker-compose logs` 输出
3. `docker-compose ps` 输出

**联系方式**：
- 电话：+852 67225983
- 邮箱：binbin6785023@gmail.com

---

© 2025 PERENNIALGRACE TRADING LIMITED
