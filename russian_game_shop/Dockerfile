# 构建阶段
FROM node:22-alpine AS builder

WORKDIR /app

# 复制package文件
COPY package.json ./
COPY pnpm-lock.yaml* ./

# 安装pnpm
RUN npm install -g pnpm

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建应用(前端+后端)
RUN pnpm run build

# 生产阶段
FROM node:22-alpine

WORKDIR /app

# 安装必要的系统工具
RUN apk add --no-cache wget

# 安装pnpm
RUN npm install -g pnpm

# 复制package文件
COPY package.json ./
COPY pnpm-lock.yaml* ./

# 安装所有依赖（包含vite等运行时需要的包）
RUN pnpm install --frozen-lockfile

# 从构建阶段复制构建产物
# Vite构建输出到 dist/public，后端构建输出到 dist/
COPY --from=builder /app/dist ./dist

# 复制必要的运行时文件
COPY drizzle ./drizzle
COPY shared ./shared

# 暴露端口
EXPOSE 3000

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/ || exit 1

# 启动应用
CMD ["node", "dist/index.js"]
