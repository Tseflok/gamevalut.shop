# GameVault - Руководство по развертыванию

## Обзор

GameVault - это полнофункциональный интернет-магазин игровых услуг, разработанный в соответствии с требованиями российского законодательства и платежных систем.

## Технологический стек

### Frontend
- **React 19** - современная библиотека для построения пользовательских интерфейсов
- **Tailwind CSS 4** - utility-first CSS фреймворк
- **tRPC 11** - типобезопасный API клиент
- **Wouter** - минималистичный роутер
- **shadcn/ui** - компоненты UI

### Backend
- **Node.js 22** - серверная среда выполнения
- **Express 4** - веб-фреймворк
- **tRPC 11** - типобезопасный API сервер
- **Drizzle ORM** - TypeScript ORM для работы с базой данных

### Database
- **MySQL/TiDB** - реляционная база данных

### Платежные системы
- **ЮKassa** (YooKassa)
- **Robokassa**
- **CloudPayments**

## Требования к хостингу

В соответствии с требованиями российских платежных систем:

1. **Статический IP-адрес** - обязательно
2. **Платный хостинг** - обязательно (не бесплатный)
3. **SSL-сертификат** - обязательно (HTTPS)
4. **Доменное имя** - рекомендуется

### Рекомендуемые характеристики сервера

- **CPU**: минимум 2 ядра
- **RAM**: минимум 2 GB
- **Диск**: минимум 20 GB SSD
- **ОС**: Ubuntu 20.04+ или аналогичная Linux-система
- **Node.js**: версия 18+
- **MySQL**: версия 8.0+

## Установка и настройка

### 1. Подготовка сервера

```bash
# Обновление системы
sudo apt update && sudo apt upgrade -y

# Установка Node.js 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Установка pnpm
npm install -g pnpm

# Установка MySQL (если не установлен)
sudo apt install -y mysql-server
```

### 2. Клонирование и установка зависимостей

```bash
# Создание директории для проекта
mkdir -p /var/www/gamevault
cd /var/www/gamevault

# Копирование файлов проекта
# (загрузите файлы проекта на сервер через FTP/SFTP или git)

# Установка зависимостей
pnpm install
```

### 3. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/gamevault

# JWT Secret (сгенерируйте случайную строку)
JWT_SECRET=your-super-secret-jwt-key-here

# Application URL
VITE_APP_URL=https://yourdomain.com

# Application Info
VITE_APP_TITLE=GameVault
VITE_APP_LOGO=https://yourdomain.com/logo.png

# OAuth (если используете Manus Auth, иначе настройте свою систему)
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OWNER_OPEN_ID=your-owner-openid
OWNER_NAME=Admin

# Payment Systems - ЮKassa
YOOKASSA_SHOP_ID=your-shop-id
YOOKASSA_SECRET_KEY=your-secret-key

# Payment Systems - Robokassa
ROBOKASSA_MERCHANT_LOGIN=your-merchant-login
ROBOKASSA_PASSWORD1=your-password-1
ROBOKASSA_PASSWORD2=your-password-2
ROBOKASSA_TEST_MODE=false

# Payment Systems - CloudPayments
CLOUDPAYMENTS_PUBLIC_ID=your-public-id
CLOUDPAYMENTS_API_SECRET=your-api-secret
```

### 4. Настройка базы данных

```bash
# Создание базы данных
mysql -u root -p
CREATE DATABASE gamevault CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'gamevault'@'localhost' IDENTIFIED BY 'your-password';
GRANT ALL PRIVILEGES ON gamevault.* TO 'gamevault'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Применение миграций
pnpm db:push

# Заполнение тестовыми данными (опционально)
node seed-data.mjs
```

### 5. Сборка проекта

```bash
# Сборка frontend и backend
pnpm build
```

### 6. Настройка процесс-менеджера (PM2)

```bash
# Установка PM2
npm install -g pm2

# Создание конфигурации PM2
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'gamevault',
    script: './dist/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
EOF

# Запуск приложения
pm2 start ecosystem.config.js

# Настройка автозапуска
pm2 startup
pm2 save
```

### 7. Настройка Nginx (обратный прокси)

```bash
# Установка Nginx
sudo apt install -y nginx

# Создание конфигурации
sudo nano /etc/nginx/sites-available/gamevault
```

Содержимое конфигурации:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL сертификаты (получите через Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Логи
    access_log /var/log/nginx/gamevault-access.log;
    error_log /var/log/nginx/gamevault-error.log;

    # Проксирование к Node.js приложению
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
    }

    # Кэширование статических файлов
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Активация конфигурации
sudo ln -s /etc/nginx/sites-available/gamevault /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 8. Получение SSL-сертификата (Let's Encrypt)

```bash
# Установка Certbot
sudo apt install -y certbot python3-certbot-nginx

# Получение сертификата
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Автообновление сертификата
sudo certbot renew --dry-run
```

## Настройка платежных систем

### ЮKassa (YooKassa)

1. Зарегистрируйтесь на https://yookassa.ru/
2. Создайте магазин в личном кабинете
3. Получите `shopId` и `secretKey`
4. Добавьте в `.env`:
   ```
   YOOKASSA_SHOP_ID=your-shop-id
   YOOKASSA_SECRET_KEY=your-secret-key
   ```
5. Настройте URL для уведомлений: `https://yourdomain.com/api/payment/yookassa/callback`

### Robokassa

1. Зарегистрируйтесь на https://robokassa.ru/
2. Создайте магазин
3. Получите `MerchantLogin`, `Password #1`, `Password #2`
4. Добавьте в `.env`:
   ```
   ROBOKASSA_MERCHANT_LOGIN=your-login
   ROBOKASSA_PASSWORD1=your-password-1
   ROBOKASSA_PASSWORD2=your-password-2
   ```
5. Настройте Result URL: `https://yourdomain.com/api/payment/robokassa/result`
6. Настройте Success URL: `https://yourdomain.com/order/success`
7. Настройте Fail URL: `https://yourdomain.com/order/fail`

### CloudPayments

1. Зарегистрируйтесь на https://cloudpayments.ru/
2. Получите `Public ID` и `API Secret`
3. Добавьте в `.env`:
   ```
   CLOUDPAYMENTS_PUBLIC_ID=your-public-id
   CLOUDPAYMENTS_API_SECRET=your-api-secret
   ```
4. Настройте URL для уведомлений: `https://yourdomain.com/api/payment/cloudpayments/callback`

## Мониторинг и обслуживание

### Просмотр логов

```bash
# Логи приложения (PM2)
pm2 logs gamevault

# Логи Nginx
sudo tail -f /var/log/nginx/gamevault-access.log
sudo tail -f /var/log/nginx/gamevault-error.log
```

### Обновление приложения

```bash
cd /var/www/gamevault

# Остановка приложения
pm2 stop gamevault

# Обновление кода (git pull или загрузка новых файлов)

# Установка зависимостей
pnpm install

# Применение миграций базы данных
pnpm db:push

# Сборка
pnpm build

# Запуск
pm2 start gamevault
```

### Резервное копирование

```bash
# Создание скрипта резервного копирования
cat > /usr/local/bin/backup-gamevault.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/gamevault"
DATE=$(date +%Y%m%d_%H%M%S)

# Создание директории для бэкапов
mkdir -p $BACKUP_DIR

# Бэкап базы данных
mysqldump -u gamevault -p gamevault > $BACKUP_DIR/db_$DATE.sql

# Бэкап файлов
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/gamevault

# Удаление старых бэкапов (старше 30 дней)
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: $DATE"
EOF

chmod +x /usr/local/bin/backup-gamevault.sh

# Добавление в cron (ежедневно в 2:00)
(crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/backup-gamevault.sh") | crontab -
```

## Безопасность

### Рекомендации по безопасности

1. **Firewall (UFW)**
   ```bash
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

2. **Fail2Ban** (защита от брутфорса)
   ```bash
   sudo apt install -y fail2ban
   sudo systemctl enable fail2ban
   sudo systemctl start fail2ban
   ```

3. **Регулярные обновления**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

4. **Ограничение доступа к базе данных**
   - Используйте сильные пароли
   - Разрешите подключение только с localhost
   - Регулярно обновляйте MySQL

5. **Защита переменных окружения**
   ```bash
   chmod 600 .env
   ```

## Соответствие требованиям

### Требования российского законодательства

✅ **Статический IP-адрес** - настраивается на хостинге  
✅ **Платный хостинг** - требуется  
✅ **Русский язык** - все страницы на русском  
✅ **Реквизиты компании** - страница `/legal`  
✅ **Публичная оферта** - страница `/offer`  
✅ **Политика конфиденциальности** - страница `/privacy`  
✅ **Политика возврата** - страница `/return-policy`  
✅ **Способы оплаты** - страница `/payment-methods`  
✅ **Регистрация пользователей** - встроенная система  
✅ **Безопасность платежей** - SSL/TLS, PCI DSS через платежные системы  

### Документы для банка

При подключении платежных систем вам потребуется предоставить:

1. Регистрационные документы компании
2. Список продаваемых услуг (должен соответствовать сайту)
3. Скриншоты всех страниц сайта
4. Подтверждение статического IP и платного хостинга
5. Описание процесса оплаты и доставки

## Поддержка

Для получения технической поддержки:

- **Email**: binbin6785023@gmail.com
- **Телефон**: +852 67225983

## Лицензия

© 2025 PERENNIALGRACE TRADING LIMITED. Все права защищены.
