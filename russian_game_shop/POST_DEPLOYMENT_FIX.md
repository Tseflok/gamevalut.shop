# 网站上线后修复指南

## 问题1：点击内容返回404错误

### 原因
这是因为前端使用了客户端路由（React Router/Wouter），但Nginx没有配置正确的fallback规则。

### 解决方案

**在宝塔面板中配置Nginx：**

1. 登录宝塔面板
2. 点击 **"网站"** → 找到 `gamevalut.shop`
3. 点击 **"设置"** → **"配置文件"**
4. 找到 `location /` 块，修改为：

```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
    
    # 重要：处理前端路由
    proxy_intercept_errors on;
    error_page 404 = @fallback;
}

location @fallback {
    proxy_pass http://localhost:3000;
}
```

5. 点击 **"保存"**
6. 重启Nginx：在终端执行 `nginx -s reload`

---

## 问题2：产品内容为空

### 原因
数据库表已创建，但没有导入示例数据。

### 解决方案

**SSH登录服务器，执行以下命令：**

```bash
# 1. 进入项目目录
cd /www/wwwroot/gamevalut.shop

# 2. 进入Docker容器
docker-compose exec app sh

# 3. 初始化数据库表结构
pnpm db:push

# 4. 导入示例数据
node seed-data.mjs

# 5. 退出容器
exit
```

**如果seed-data.mjs不存在，手动创建：**

```bash
# 在服务器上创建文件
cd /www/wwwroot/gamevalut.shop
nano seed-data.mjs
```

粘贴以下内容：

```javascript
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.js';

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection, { schema, mode: 'default' });

console.log('开始导入示例数据...');

// 1. 创建分类
const categories = [
  { id: 1, name: 'Steam', slug: 'steam', description: 'Steam游戏平台充值卡和游戏点数', icon: '🎮' },
  { id: 2, name: 'PlayStation', slug: 'playstation', description: 'PlayStation Network充值卡', icon: '🎯' },
  { id: 3, name: 'Xbox', slug: 'xbox', description: 'Xbox Game Pass和充值卡', icon: '🎲' },
  { id: 4, name: 'Мобильные игры', slug: 'mobile', description: '手机游戏充值服务', icon: '📱' }
];

for (const cat of categories) {
  await db.insert(schema.categories).values(cat).onDuplicateKeyUpdate({ set: { name: cat.name } });
}
console.log('✓ 分类导入完成');

// 2. 创建产品
const products = [
  {
    name: 'Steam Wallet 500₽',
    slug: 'steam-wallet-500',
    description: 'Пополнение кошелька Steam на 500 рублей. Мгновенная доставка кода.',
    price: 500.00,
    originalPrice: 600.00,
    categoryId: 1,
    stock: 100,
    imageUrl: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=Steam+500',
    featured: true,
    status: 'active'
  },
  {
    name: 'Steam Wallet 1000₽',
    slug: 'steam-wallet-1000',
    description: 'Пополнение кошелька Steam на 1000 рублей. Мгновенная доставка кода.',
    price: 1000.00,
    originalPrice: 1200.00,
    categoryId: 1,
    stock: 100,
    imageUrl: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=Steam+1000',
    featured: true,
    status: 'active'
  },
  {
    name: 'PlayStation Plus 1 месяц',
    slug: 'playstation-plus-1-month',
    description: 'Подписка PlayStation Plus на 1 месяц. Доступ к сотням онлайн-игр и бесплатным играм месяца.',
    price: 699.00,
    originalPrice: 799.00,
    categoryId: 2,
    stock: 50,
    imageUrl: 'https://via.placeholder.com/400x300/ec4899/ffffff?text=PS+Plus',
    featured: true,
    status: 'active'
  },
  {
    name: 'Xbox Game Pass Ultimate 1 месяц',
    slug: 'xbox-game-pass-ultimate',
    description: 'Xbox Game Pass Ultimate на 1 месяц. Доступ к сотням игр на Xbox и ПК.',
    price: 799.00,
    originalPrice: 999.00,
    categoryId: 3,
    stock: 50,
    imageUrl: 'https://via.placeholder.com/400x300/10b981/ffffff?text=Game+Pass',
    featured: true,
    status: 'active'
  }
];

for (const product of products) {
  await db.insert(schema.products).values(product).onDuplicateKeyUpdate({ set: { name: product.name } });
}
console.log('✓ 产品导入完成');

console.log('✅ 所有示例数据导入成功！');
await connection.end();
process.exit(0);
```

保存后执行：
```bash
docker-compose exec app node seed-data.mjs
```

---

## 验证修复

1. **验证404修复**：
   - 访问 https://gamevalut.shop/products
   - 访问 https://gamevalut.shop/category/steam
   - 应该能正常显示页面

2. **验证数据导入**：
   - 访问首页，应该能看到4个产品
   - 点击"Каталог товаров"，应该能看到产品列表
   - 点击分类，应该能看到对应的产品

---

## 常见问题

### Q: 执行seed-data.mjs报错
**A:** 确保在Docker容器内执行：
```bash
docker-compose exec app sh
node seed-data.mjs
```

### Q: Nginx配置后还是404
**A:** 检查Nginx是否重启成功：
```bash
nginx -t  # 测试配置
nginx -s reload  # 重新加载
```

### Q: 数据库连接失败
**A:** 检查.env文件中的DATABASE_URL是否正确，确保数据库容器正在运行：
```bash
docker-compose ps
```

---

## 需要帮助？

如果遇到任何问题，请提供：
1. 错误截图
2. 浏览器控制台错误信息（F12）
3. Docker日志：`docker-compose logs -f`
