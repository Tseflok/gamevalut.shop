-- 数据库初始化脚本
-- 此脚本会在MySQL容器首次启动时自动执行

-- 确保使用正确的数据库
USE russian_game_shop;

-- 设置字符集
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- 注意：实际的表结构由Drizzle ORM管理
-- 运行应用前需要执行: pnpm db:push

-- 可以在这里添加初始数据（可选）
-- 例如：默认分类、默认产品等

-- 示例：插入默认管理员（如果需要）
-- INSERT INTO users (openId, name, email, role, createdAt, updatedAt, lastSignedIn)
-- VALUES ('admin-openid', 'Admin', 'admin@example.com', 'admin', NOW(), NOW(), NOW())
-- ON DUPLICATE KEY UPDATE updatedAt = NOW();

-- 完成
SELECT 'Database initialized successfully' AS message;
