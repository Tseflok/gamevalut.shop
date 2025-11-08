# GameVault 部署说明 - 更新版本

## 📦 部署包内容

本部署包包含最新的代码，修复了以下问题：
- ✅ 添加完整的导航栏（Header组件）
- ✅ 添加完整的页脚（Footer组件）
- ✅ 修复注册和登录功能
- ✅ 所有依赖完整（bcryptjs、jsonwebtoken等）

## 🚀 部署步骤

### 1. 上传部署包到服务器

使用宝塔文件管理器：
1. 登录宝塔面板
2. 进入文件管理
3. 导航到 `/www/wwwroot/`
4. 上传 `gamevault-deployment-latest.tar.gz`
5. 解压文件（会创建 `russian_game_shop` 目录）

### 2. 备份旧代码（可选但推荐）

```bash
cd /www/wwwroot
sudo mv gamevalut.shop gamevalut.shop.backup.$(date +%Y%m%d_%H%M%S)
```

### 3. 替换代码

```bash
# 删除旧代码（或者已经备份了）
cd /www/wwwroot
sudo rm -rf gamevalut.shop

# 重命名新代码目录
sudo mv russian_game_shop gamevalut.shop
cd gamevalut.shop
```

### 4. 停止旧容器

```bash
cd /www/wwwroot/gamevalut.shop
sudo docker-compose down
```

### 5. 重新构建Docker镜像

**重要：必须使用 --no-cache 确保使用最新代码！**

```bash
sudo docker-compose build --no-cache
```

这个过程需要5-10分钟，请耐心等待。

### 6. 启动新容器

```bash
sudo docker-compose up -d
```

### 7. 查看日志确认启动成功

```bash
sudo docker-compose logs -f
```

看到以下信息说明启动成功：
```
gamevalut_app  | Server running on http://localhost:3000/
gamevalut_db   | ready for connections
```

按 `Ctrl+C` 退出日志查看。

### 8. 验证网站功能

访问 https://gamevalut.shop 并检查：

1. **导航栏显示**
   - 顶部应该显示：GameVault Logo、导航链接、购物车、用户按钮
   
2. **注册功能**
   - 点击右上角"Регистрация"按钮
   - 应该能够输入：姓名、邮箱、密码
   - 提交后应该显示成功提示

3. **登录功能**
   - 点击右上角"Войти"按钮
   - 输入注册的邮箱和密码
   - 登录成功后应该跳转到产品页面

4. **产品列表**
   - 首页应该显示产品分类和热门产品
   - 点击"В корзину"应该显示成功提示

5. **页脚显示**
   - 页面底部应该显示完整的页脚信息

## 🔧 故障排查

### 问题1：容器启动失败

```bash
# 查看详细日志
sudo docker-compose logs

# 检查容器状态
sudo docker ps -a
```

### 问题2：数据库连接失败

```bash
# 检查数据库容器
sudo docker exec -it gamevalut_db mysql -uroot -pGameVault2024Secure! -e "SHOW DATABASES;"

# 如果数据库为空，运行迁移
sudo docker exec -it gamevalut_app sh -c "cd /app && pnpm db:push"
```

### 问题3：页面仍然显示旧版本

1. **清除浏览器缓存**
   - 按 `Ctrl+Shift+Delete`
   - 选择"缓存的图片和文件"
   - 点击"清除数据"

2. **强制刷新页面**
   - 按 `Ctrl+F5`（Windows）
   - 按 `Cmd+Shift+R`（Mac）

3. **检查Docker镜像是否重新构建**
   ```bash
   # 查看镜像构建时间
   sudo docker images | grep gamevalut
   
   # 如果时间不是最新的，重新构建
   sudo docker-compose build --no-cache
   sudo docker-compose up -d
   ```

### 问题4：依赖安装失败

如果构建时提示依赖错误：

```bash
# 进入容器手动安装
sudo docker exec -it gamevalut_app sh
cd /app
pnpm install
exit

# 重启容器
sudo docker-compose restart
```

## 📊 验证清单

部署完成后，请逐项检查：

- [ ] 网站可以访问（https://gamevalut.shop）
- [ ] 导航栏显示正常（顶部有Logo和菜单）
- [ ] 页脚显示正常（底部有公司信息）
- [ ] 注册页面可以输入（姓名、邮箱、密码）
- [ ] 注册功能正常（提交后显示成功）
- [ ] 登录功能正常（输入邮箱密码可以登录）
- [ ] 产品列表显示正常（首页有分类和产品）
- [ ] 购物车功能正常（点击"В корзину"有提示）
- [ ] 所有链接可以点击（导航栏、页脚链接）

## 🎉 部署成功！

如果所有检查项都通过，恭喜你！网站已经成功更新到最新版本。

现在你的网站拥有：
- ✅ 完整的导航栏和页脚
- ✅ 用户注册和登录功能
- ✅ 购物车功能
- ✅ 产品展示和分类
- ✅ 所有法律合规页面

## 📞 需要帮助？

如果遇到问题，请提供以下信息：
1. 错误截图
2. Docker日志（`sudo docker-compose logs`）
3. 浏览器控制台错误（F12 -> Console）

---

**部署时间：** 2025-11-07  
**版本：** 7ec8ab2e  
**包含功能：** 导航栏、页脚、注册登录、购物车、产品管理
