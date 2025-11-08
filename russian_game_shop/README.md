# GameVault - Магазин игровых услуг

![GameVault](https://img.shields.io/badge/GameVault-v1.0-purple)
![License](https://img.shields.io/badge/license-Proprietary-red)
![Node](https://img.shields.io/badge/node-22.x-green)
![React](https://img.shields.io/badge/react-19-blue)

**GameVault** - это современный интернет-магазин игровых услуг (пополнение счетов, игровые карты, подписки), разработанный в полном соответствии с требованиями российского законодательства и платежных систем.

## ✨ Основные возможности

### Для покупателей
- 🎮 **Широкий ассортимент** - Steam Wallet, PlayStation Plus, Xbox Game Pass и многое другое
- ⚡ **Мгновенная доставка** - получение кода в течение 1-5 минут после оплаты
- 💳 **Удобная оплата** - ЮKassa, Robokassa, CloudPayments
- 🔒 **Безопасность** - SSL/TLS шифрование, PCI DSS сертификация
- 📱 **Личный кабинет** - история заказов, отслеживание статуса
- 🇷🇺 **На русском языке** - полностью русскоязычный интерфейс

### Для администраторов
- 📊 **Панель управления** - управление продуктами, заказами, пользователями
- 💰 **Управление платежами** - отслеживание транзакций, возвраты
- 📈 **Аналитика** - статистика продаж, популярные товары
- 🔧 **Гибкие настройки** - цены, категории, способы доставки

## 🛠 Технологический стек

### Frontend
- **React 19** - современная библиотека UI
- **TypeScript** - типобезопасность
- **Tailwind CSS 4** - стилизация
- **tRPC** - типобезопасный API клиент
- **shadcn/ui** - компоненты UI
- **Wouter** - роутинг

### Backend
- **Node.js 22** - серверная платформа
- **Express 4** - веб-фреймворк
- **tRPC 11** - типобезопасный API
- **Drizzle ORM** - работа с базой данных
- **JWT** - аутентификация

### Database
- **MySQL 8** - реляционная база данных
- **Drizzle Kit** - миграции

### Платежные системы
- **ЮKassa** (YooKassa) - универсальная платежная система от Сбербанка
- **Robokassa** - платежный агрегатор
- **CloudPayments** - современная платежная система

## 📋 Требования

### Системные требования
- Node.js 18+ (рекомендуется 22)
- MySQL 8.0+
- pnpm (или npm/yarn)

### Требования к хостингу
- ✅ Статический IP-адрес
- ✅ Платный хостинг (не бесплатный)
- ✅ SSL-сертификат (HTTPS)
- ✅ Минимум 2 GB RAM, 2 CPU cores

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
pnpm install
```

### 2. Настройка переменных окружения

Создайте файл `.env`:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/gamevault

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key

# Application
VITE_APP_TITLE=GameVault
VITE_APP_URL=http://localhost:3000

# Payment Systems
YOOKASSA_SHOP_ID=your-shop-id
YOOKASSA_SECRET_KEY=your-secret-key

ROBOKASSA_MERCHANT_LOGIN=your-login
ROBOKASSA_PASSWORD1=your-password-1
ROBOKASSA_PASSWORD2=your-password-2

CLOUDPAYMENTS_PUBLIC_ID=your-public-id
CLOUDPAYMENTS_API_SECRET=your-api-secret
```

### 3. Настройка базы данных

```bash
# Применение миграций
pnpm db:push

# Заполнение тестовыми данными (опционально)
node seed-data.mjs
```

### 4. Запуск в режиме разработки

```bash
pnpm dev
```

Откройте http://localhost:3000 в браузере.

### 5. Сборка для production

```bash
pnpm build
pnpm start
```

## 📁 Структура проекта

```
russian_game_shop/
├── client/                 # Frontend приложение
│   ├── src/
│   │   ├── pages/         # Страницы
│   │   ├── components/    # Компоненты UI
│   │   ├── contexts/      # React контексты
│   │   ├── hooks/         # Пользовательские хуки
│   │   └── lib/           # Утилиты и библиотеки
│   ├── public/            # Статические файлы
│   └── index.html         # HTML шаблон
├── server/                # Backend приложение
│   ├── routers.ts         # tRPC роутеры
│   ├── db.ts              # Запросы к БД
│   ├── payment-systems.ts # Интеграция платежных систем
│   └── _core/             # Ядро сервера
├── drizzle/               # База данных
│   └── schema.ts          # Схема БД
├── shared/                # Общий код
├── DEPLOYMENT.md          # Руководство по развертыванию
└── package.json           # Зависимости
```

## 🎨 Дизайн

Сайт выполнен в **игровом киберпанк стиле**:
- 🌌 Темный фон с градиентами
- 💜 Неоновые акценты (фиолетовый, голубой, розовый)
- ⚡ Анимации и эффекты свечения
- 🎮 Игровая тематика в иконках и элементах

## 📄 Страницы сайта

### Публичные страницы
- `/` - Главная страница
- `/products` - Каталог товаров
- `/legal` - Информация о компании
- `/offer` - Публичная оферта
- `/privacy` - Политика конфиденциальности
- `/payment-methods` - Способы оплаты
- `/return-policy` - Политика возврата

### Защищенные страницы (требуют авторизации)
- `/orders` - История заказов
- `/admin` - Панель администратора (только для админов)

## 🔐 Безопасность

### Реализованные меры безопасности
- ✅ SSL/TLS шифрование всех данных
- ✅ JWT аутентификация с защищенными токенами
- ✅ Хеширование паролей
- ✅ Защита от CSRF атак
- ✅ Валидация всех входных данных
- ✅ Безопасное хранение платежных данных (токенизация)
- ✅ 3D-Secure для карточных платежей
- ✅ Мониторинг подозрительных транзакций

### Соответствие стандартам
- ✅ PCI DSS (через платежные системы)
- ✅ 152-ФЗ "О персональных данных"
- ✅ 54-ФЗ "О применении ККТ"
- ✅ Закон "О защите прав потребителей"

## 💳 Платежные системы

### ЮKassa (YooKassa)
- Банковские карты (Visa, Mastercard, МИР)
- ЮMoney кошелек
- Система быстрых платежей (СБП)
- Интернет-банкинг

### Robokassa
- Банковские карты
- Электронные кошельки (QIWI, WebMoney)
- Мобильные платежи
- Терминалы оплаты

### CloudPayments
- Банковские карты
- Apple Pay / Google Pay / Samsung Pay
- Рекуррентные платежи

## 📊 База данных

### Основные таблицы
- `users` - Пользователи
- `categories` - Категории товаров
- `products` - Товары
- `orders` - Заказы
- `order_items` - Позиции заказов
- `payments` - Платежи

### Миграции

```bash
# Создание новой миграции
pnpm db:generate

# Применение миграций
pnpm db:push

# Откат миграций
pnpm db:drop
```

## 🧪 Тестирование

```bash
# Запуск тестов
pnpm test

# Тестирование с покрытием
pnpm test:coverage

# E2E тесты
pnpm test:e2e
```

## 📝 API документация

API построен на tRPC и автоматически генерирует типы TypeScript.

### Основные эндпоинты

#### Аутентификация
- `auth.me` - Получить текущего пользователя
- `auth.logout` - Выход из системы

#### Продукты
- `products.list` - Список продуктов
- `products.getById` - Получить продукт по ID
- `products.getByCategory` - Продукты по категории

#### Заказы
- `orders.create` - Создать заказ
- `orders.myOrders` - Мои заказы
- `orders.getById` - Получить заказ по ID

#### Платежи
- `payments.initiate` - Инициировать платеж
- `payments.verify` - Проверить статус платежа

#### Администрирование (только для админов)
- `admin.products.create` - Создать продукт
- `admin.products.update` - Обновить продукт
- `admin.products.delete` - Удалить продукт
- `admin.orders.list` - Все заказы

## 🌐 Развертывание

Подробное руководство по развертыванию см. в [DEPLOYMENT.md](./DEPLOYMENT.md).

### Быстрое развертывание

```bash
# Сборка проекта
pnpm build

# Запуск с PM2
pm2 start dist/index.js --name gamevault

# Настройка Nginx
sudo nano /etc/nginx/sites-available/gamevault

# Получение SSL-сертификата
sudo certbot --nginx -d yourdomain.com
```

## 📞 Контакты

**PERENNIALGRACE TRADING LIMITED**

- 📍 Адрес: FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG
- 📧 Email: binbin6785023@gmail.com
- 📱 Телефон: +852 67225983
- 🆔 ИНН: 7 7 5 0 0 2 3 1 - 0 0 0 - 1 2 - 2 0 - 8

## 📜 Лицензия

© 2025 PERENNIALGRACE TRADING LIMITED. Все права защищены.

Этот проект является проприетарным программным обеспечением. Несанкционированное копирование, распространение или модификация запрещены.

## 🙏 Благодарности

- [React](https://react.dev/) - UI библиотека
- [tRPC](https://trpc.io/) - Типобезопасный API
- [Tailwind CSS](https://tailwindcss.com/) - CSS фреймворк
- [shadcn/ui](https://ui.shadcn.com/) - Компоненты UI
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript ORM

---

**Сделано с ❤️ для игрового сообщества**
