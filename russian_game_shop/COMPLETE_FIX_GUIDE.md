# GameVault 完整修复指南

**适用场景**：网站已部署但商品数据为空，需要初始化数据库

**预计时间**：5-10分钟

---

## 第一步：连接到服务器

使用SSH连接到您的EC2实例：

```bash
ssh ubuntu@3.23.126.126
```

如果使用密钥文件：

```bash
ssh -i your-key.pem ubuntu@3.23.126.126
```

**验证连接成功**：您应该看到类似这样的提示符：

```
ubuntu@ip-172-31-44-241:~$
```

---

## 第二步：下载修复脚本

在服务器上执行以下命令下载修复脚本：

```bash
cd /www/wwwroot/gamevalut.shop
sudo curl -o fix-deployment.sh https://raw.githubusercontent.com/yourusername/gamevault/main/fix-deployment.sh
```

**或者手动创建脚本**：

```bash
cd /www/wwwroot/gamevalut.shop
sudo nano fix-deployment.sh
```

然后复制粘贴以下内容：

```bash
#!/bin/bash

# GameVault 部署修复脚本
set -e

echo "=========================================="
echo "GameVault 部署修复脚本"
echo "=========================================="
echo ""

if [ "$EUID" -ne 0 ]; then 
    echo "❌ 错误：此脚本需要root权限"
    echo "请使用: sudo bash fix-deployment.sh"
    exit 1
fi

cd /www/wwwroot/gamevalut.shop || exit 1

echo "✅ 当前目录: $(pwd)"
echo ""

echo "📦 检查Docker容器状态..."
if ! docker-compose ps | grep -q "Up"; then
    echo "⚠️  容器未运行，正在启动..."
    docker-compose up -d
    sleep 5
fi

echo "✅ Docker容器运行正常"
echo ""

echo "📝 创建SQL初始化文件..."
cat > /tmp/init-products.sql << 'SQLEOF'
INSERT INTO categories (nameRu, nameEn, slug, description, icon, displayOrder) VALUES
('Steam', 'Steam', 'steam', 'Пополнение кошелька Steam, игровые ключи и подарочные карты', '🎮', 1),
('PlayStation', 'PlayStation', 'playstation', 'PlayStation Network карты и подписки PS Plus', '🎯', 2),
('Xbox', 'Xbox', 'xbox', 'Xbox Live Gold и Game Pass подписки', '🎲', 3),
('Мобильные игры', 'Mobile Games', 'mobile-games', 'Пополнение мобильных игр и игровая валюта', '📱', 4)
ON DUPLICATE KEY UPDATE nameRu=VALUES(nameRu);

INSERT INTO products (categoryId, nameRu, nameEn, slug, descriptionRu, descriptionEn, priceKopecks, originalPriceKopecks, characteristicsRu, deliveryMethod, deliveryTimeMinutes, stock, isFeatured, displayOrder, status) VALUES
(1, 'Steam Wallet 500₽', 'Steam Wallet 500₽', 'steam-wallet-500', 'Пополнение кошелька Steam на 500 рублей. Мгновенная доставка кода после оплаты.', 'Steam Wallet top-up for 500 rubles. Instant code delivery after payment.', 50000, 60000, 'Цифровой код для пополнения кошелька Steam. Регион: Россия. Срок действия: не ограничен.', 'instant', 1, 100, 1, 1, 'active'),
(1, 'Steam Wallet 1000₽', 'Steam Wallet 1000₽', 'steam-wallet-1000', 'Пополнение кошелька Steam на 1000 рублей. Мгновенная доставка кода после оплаты.', 'Steam Wallet top-up for 1000 rubles. Instant code delivery after payment.', 100000, 120000, 'Цифровой код для пополнения кошелька Steam. Регион: Россия. Срок действия: не ограничен.', 'instant', 1, 100, 1, 2, 'active'),
(2, 'PlayStation Plus 1 месяц', 'PlayStation Plus 1 Month', 'ps-plus-1-month', 'Подписка PlayStation Plus на 1 месяц. Доступ к онлайн-играм и бесплатным играм месяца.', 'PlayStation Plus subscription for 1 month. Access to online gaming and free monthly games.', 69900, 79900, 'Цифровой код активации подписки PS Plus. Регион: Россия. Требуется аккаунт PSN.', 'instant', 5, 50, 1, 3, 'active'),
(3, 'Xbox Game Pass Ultimate 1 месяц', 'Xbox Game Pass Ultimate 1 Month', 'xbox-gpu-1-month', 'Xbox Game Pass Ultimate на 1 месяц. Доступ к сотням игр на Xbox и ПК.', 'Xbox Game Pass Ultimate for 1 month. Access to hundreds of games on Xbox and PC.', 79900, 99900, 'Цифровой код активации подписки Xbox Game Pass Ultimate. Работает на Xbox и Windows PC.', 'instant', 5, 50, 1, 4, 'active'),
(1, 'Steam Wallet 2000₽', 'Steam Wallet 2000₽', 'steam-wallet-2000', 'Пополнение кошелька Steam на 2000 рублей. Мгновенная доставка кода после оплаты.', 'Steam Wallet top-up for 2000 rubles. Instant code delivery after payment.', 200000, 220000, 'Цифровой код для пополнения кошелька Steam. Регион: Россия. Срок действия: не ограничен.', 'instant', 1, 100, 1, 5, 'active'),
(2, 'PlayStation Plus 3 месяца', 'PlayStation Plus 3 Months', 'ps-plus-3-months', 'Подписка PlayStation Plus на 3 месяца. Доступ к онлайн-играм и бесплатным играм месяца.', 'PlayStation Plus subscription for 3 months. Access to online gaming and free monthly games.', 189900, 209900, 'Цифровой код активации подписки PS Plus. Регион: Россия. Требуется аккаунт PSN.', 'instant', 5, 30, 1, 6, 'active'),
(3, 'Xbox Game Pass Ultimate 3 месяца', 'Xbox Game Pass Ultimate 3 Months', 'xbox-gpu-3-months', 'Xbox Game Pass Ultimate на 3 месяца. Доступ к сотням игр на Xbox и ПК.', 'Xbox Game Pass Ultimate for 3 months. Access to hundreds of games on Xbox and PC.', 219900, 269900, 'Цифровой код активации подписки Xbox Game Pass Ultimate. Работает на Xbox и Windows PC.', 'instant', 5, 30, 1, 7, 'active'),
(4, 'Mobile Legends 250 Diamonds', 'Mobile Legends 250 Diamonds', 'ml-250-diamonds', 'Пополнение Mobile Legends на 250 алмазов. Быстрая доставка на ваш игровой аккаунт.', 'Mobile Legends top-up for 250 diamonds. Fast delivery to your game account.', 39900, NULL, 'Пополнение игровой валюты Mobile Legends. Требуется ID игрока и сервер.', 'manual', 30, 100, 1, 8, 'active')
ON DUPLICATE KEY UPDATE nameRu=VALUES(nameRu);
SQLEOF

echo "✅ SQL文件创建成功"
echo ""

echo "📥 导入商品数据到数据库..."
docker-compose exec -T db mysql -uroot -pGameVault2024Secure gamevault < /tmp/init-products.sql

if [ $? -eq 0 ]; then
    echo "✅ 数据导入成功！"
else
    echo "❌ 数据导入失败"
    exit 1
fi

echo ""
echo "🔍 验证数据..."
echo ""
echo "=== 分类数据 ==="
docker-compose exec db mysql -uroot -pGameVault2024Secure gamevault -e "SELECT id, nameRu, slug FROM categories;"
echo ""
echo "=== 商品数据 ==="
docker-compose exec db mysql -uroot -pGameVault2024Secure gamevault -e "SELECT id, nameRu, priceKopecks/100 as price_rub FROM products;"
echo ""

rm -f /tmp/init-products.sql

echo "=========================================="
echo "✅ 修复完成！"
echo "=========================================="
echo ""
echo "访问网站: https://gamevalut.shop"
echo ""
```

按 `Ctrl+X`，然后按 `Y`，再按 `Enter` 保存。

---

## 第三步：赋予执行权限

```bash
sudo chmod +x fix-deployment.sh
```

---

## 第四步：执行修复脚本

```bash
sudo bash fix-deployment.sh
```

**预期输出**：

```
==========================================
GameVault 部署修复脚本
==========================================

✅ 当前目录: /www/wwwroot/gamevalut.shop

📦 检查Docker容器状态...
✅ Docker容器运行正常

📝 创建SQL初始化文件...
✅ SQL文件创建成功

📥 导入商品数据到数据库...
✅ 数据导入成功！

🔍 验证数据...

=== 分类数据 ===
+----+------------------+---------------+
| id | nameRu           | slug          |
+----+------------------+---------------+
|  1 | Steam            | steam         |
|  2 | PlayStation      | playstation   |
|  3 | Xbox             | xbox          |
|  4 | Мобильные игры   | mobile-games  |
+----+------------------+---------------+

=== 商品数据 ===
+----+--------------------------------+-----------+
| id | nameRu                         | price_rub |
+----+--------------------------------+-----------+
|  1 | Steam Wallet 500₽              |    500.00 |
|  2 | Steam Wallet 1000₽             |   1000.00 |
|  3 | PlayStation Plus 1 месяц       |    699.00 |
|  4 | Xbox Game Pass Ultimate 1 мес  |    799.00 |
|  5 | Steam Wallet 2000₽             |   2000.00 |
|  6 | PlayStation Plus 3 месяца      |   1899.00 |
|  7 | Xbox Game Pass Ultimate 3 мес  |   2199.00 |
|  8 | Mobile Legends 250 Diamonds    |    399.00 |
+----+--------------------------------+-----------+

==========================================
✅ 修复完成！
==========================================

访问网站: https://gamevalut.shop
```

---

## 第五步：验证网站

打开浏览器访问：

- **首页**：https://gamevalut.shop
- **产品页面**：https://gamevalut.shop/products

您应该能看到8个商品展示在页面上！

---

## 常见问题

### 问题1：权限错误 `permission denied`

**解决方案**：确保使用 `sudo` 执行脚本

```bash
sudo bash fix-deployment.sh
```

### 问题2：Docker容器未运行

**解决方案**：手动启动容器

```bash
cd /www/wwwroot/gamevalut.shop
sudo docker-compose up -d
```

### 问题3：数据库连接失败

**解决方案**：检查数据库密码

```bash
sudo docker-compose exec db mysql -uroot -pGameVault2024Secure -e "SHOW DATABASES;"
```

如果密码错误，请检查 `.env` 文件中的 `MYSQL_ROOT_PASSWORD`。

### 问题4：网站仍然显示空白

**解决方案**：清除浏览器缓存并强制刷新（Ctrl+Shift+R）

---

## 下一步：配置用户登录功能

商品数据导入成功后，如需配置用户登录注册功能，请参考 `OAUTH_SETUP.md` 文档。

**简要说明**：

当前网站使用 Manus OAuth 认证系统。由于您的网站部署在独立服务器上，需要：

1. 在 Manus 平台注册应用获取 `VITE_APP_ID`
2. 或者替换为其他认证系统（Google OAuth、自建登录等）

**临时方案**：您可以直接在数据库中手动添加管理员用户进行测试。

---

## 技术支持

如果遇到问题，请提供以下信息：

1. 脚本执行的完整输出
2. Docker容器状态：`sudo docker-compose ps`
3. 应用日志：`sudo docker-compose logs app --tail=50`
4. 数据库日志：`sudo docker-compose logs db --tail=50`

---

**作者**：Manus AI  
**更新时间**：2025-11-07
