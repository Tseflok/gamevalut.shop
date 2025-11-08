#!/bin/bash

# GameVault 部署修复脚本
# 用途：初始化数据库商品数据
# 使用方法：sudo bash fix-deployment.sh

set -e  # 遇到错误立即退出

echo "=========================================="
echo "GameVault 部署修复脚本"
echo "=========================================="
echo ""

# 检查是否有root权限
if [ "$EUID" -ne 0 ]; then 
    echo "❌ 错误：此脚本需要root权限"
    echo "请使用: sudo bash fix-deployment.sh"
    exit 1
fi

# 进入项目目录
cd /www/wwwroot/gamevalut.shop || {
    echo "❌ 错误：项目目录不存在"
    exit 1
}

echo "✅ 当前目录: $(pwd)"
echo ""

# 检查Docker容器状态
echo "📦 检查Docker容器状态..."
if ! docker-compose ps | grep -q "Up"; then
    echo "⚠️  容器未运行，正在启动..."
    docker-compose up -d
    sleep 5
fi

echo "✅ Docker容器运行正常"
echo ""

# 创建SQL初始化文件
echo "📝 创建SQL初始化文件..."
cat > /tmp/init-products.sql << 'SQLEOF'
-- 插入分类
INSERT INTO categories (nameRu, nameEn, slug, description, icon, displayOrder) VALUES
('Steam', 'Steam', 'steam', 'Пополнение кошелька Steam, игровые ключи и подарочные карты', '🎮', 1),
('PlayStation', 'PlayStation', 'playstation', 'PlayStation Network карты и подписки PS Plus', '🎯', 2),
('Xbox', 'Xbox', 'xbox', 'Xbox Live Gold и Game Pass подписки', '🎲', 3),
('Мобильные игры', 'Mobile Games', 'mobile-games', 'Пополнение мобильных игр и игровая валюта', '📱', 4)
ON DUPLICATE KEY UPDATE nameRu=VALUES(nameRu);

-- 插入商品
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

echo "✅ SQL文件创建成功: /tmp/init-products.sql"
echo ""

# 导入SQL数据
echo "📥 导入商品数据到数据库..."
docker-compose exec -T db mysql -uroot -pGameVault2024Secure gamevault < /tmp/init-products.sql

if [ $? -eq 0 ]; then
    echo "✅ 数据导入成功！"
else
    echo "❌ 数据导入失败"
    exit 1
fi

echo ""

# 验证数据
echo "🔍 验证数据..."
echo ""
echo "=== 分类数据 ==="
docker-compose exec db mysql -uroot -pGameVault2024Secure gamevault -e "SELECT id, nameRu, slug FROM categories;"
echo ""
echo "=== 商品数据 ==="
docker-compose exec db mysql -uroot -pGameVault2024Secure gamevault -e "SELECT id, nameRu, priceKopecks/100 as price_rub, stock FROM products;"
echo ""

# 清理临时文件
rm -f /tmp/init-products.sql

echo "=========================================="
echo "✅ 修复完成！"
echo "=========================================="
echo ""
echo "📌 下一步操作："
echo "1. 访问网站首页: https://gamevalut.shop"
echo "2. 应该能看到商品展示了"
echo "3. 如需配置用户登录功能，请查看 OAUTH_SETUP.md"
echo ""
