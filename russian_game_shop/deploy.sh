#!/bin/bash

# GameVault 部署脚本
# 用于快速部署到生产环境

set -e

echo "======================================"
echo "GameVault 部署脚本"
echo "======================================"
echo ""

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "错误: Docker未安装，请先安装Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "错误: Docker Compose未安装，请先安装Docker Compose"
    exit 1
fi

# 检查.env文件
if [ ! -f .env ]; then
    echo "警告: .env文件不存在"
    echo "请创建.env文件并配置必要的环境变量"
    echo "参考ENV_VARIABLES.md文件"
    exit 1
fi

echo "1. 停止现有容器..."
docker-compose down

echo ""
echo "2. 拉取最新镜像..."
docker-compose pull

echo ""
echo "3. 构建应用镜像..."
docker-compose build --no-cache

echo ""
echo "4. 启动服务..."
docker-compose up -d

echo ""
echo "5. 等待数据库启动..."
sleep 10

echo ""
echo "6. 运行数据库迁移..."
docker-compose exec app pnpm db:push

echo ""
echo "7. 检查服务状态..."
docker-compose ps

echo ""
echo "======================================"
echo "部署完成！"
echo "======================================"
echo ""
echo "访问地址: http://localhost (或您配置的域名)"
echo ""
echo "查看日志: docker-compose logs -f"
echo "停止服务: docker-compose down"
echo "重启服务: docker-compose restart"
echo ""
