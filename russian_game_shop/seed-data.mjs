import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { categories, products } from "./drizzle/schema.js";

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection, { mode: 'default' });

async function seed() {
  console.log("Seeding database...");

  // Create categories
  const categoryData = [
    {
      nameRu: "Steam",
      nameEn: "Steam",
      slug: "steam",
      description: "Пополнение кошелька Steam, игровые ключи и подарочные карты",
      icon: "🎮",
      displayOrder: 1,
    },
    {
      nameRu: "PlayStation",
      nameEn: "PlayStation",
      slug: "playstation",
      description: "PlayStation Network карты и подписки PS Plus",
      icon: "🎯",
      displayOrder: 2,
    },
    {
      nameRu: "Xbox",
      nameEn: "Xbox",
      slug: "xbox",
      description: "Xbox Live Gold и Game Pass подписки",
      icon: "🎲",
      displayOrder: 3,
    },
    {
      nameRu: "Мобильные игры",
      nameEn: "Mobile Games",
      slug: "mobile-games",
      description: "Пополнение мобильных игр и игровая валюта",
      icon: "📱",
      displayOrder: 4,
    },
  ];

  for (const cat of categoryData) {
    await db.insert(categories).values(cat);
  }
  console.log("Categories created");

  // Create sample products
  const productData = [
    {
      categoryId: 1,
      nameRu: "Steam Wallet 500₽",
      nameEn: "Steam Wallet 500₽",
      slug: "steam-wallet-500",
      descriptionRu: "Пополнение кошелька Steam на 500 рублей. Мгновенная доставка кода.",
      descriptionEn: "Steam Wallet top-up for 500 rubles. Instant code delivery.",
      priceKopecks: 50000,
      characteristicsRu: "Цифровой код для пополнения кошелька Steam. Регион: Россия.",
      deliveryMethod: "instant",
      deliveryTimeMinutes: 1,
      stock: 100,
      isFeatured: true,
      displayOrder: 1,
    },
    {
      categoryId: 1,
      nameRu: "Steam Wallet 1000₽",
      nameEn: "Steam Wallet 1000₽",
      slug: "steam-wallet-1000",
      descriptionRu: "Пополнение кошелька Steam на 1000 рублей. Мгновенная доставка кода.",
      descriptionEn: "Steam Wallet top-up for 1000 rubles. Instant code delivery.",
      priceKopecks: 100000,
      originalPriceKopecks: 105000,
      characteristicsRu: "Цифровой код для пополнения кошелька Steam. Регион: Россия.",
      deliveryMethod: "instant",
      deliveryTimeMinutes: 1,
      stock: 100,
      isFeatured: true,
      displayOrder: 2,
    },
    {
      categoryId: 2,
      nameRu: "PlayStation Plus 1 месяц",
      nameEn: "PlayStation Plus 1 Month",
      slug: "ps-plus-1-month",
      descriptionRu: "Подписка PlayStation Plus на 1 месяц. Доступ к онлайн-играм и бесплатным играм месяца.",
      descriptionEn: "PlayStation Plus subscription for 1 month. Access to online gaming and free monthly games.",
      priceKopecks: 69900,
      characteristicsRu: "Цифровой код активации подписки PS Plus. Регион: Россия.",
      deliveryMethod: "instant",
      deliveryTimeMinutes: 5,
      stock: 50,
      isFeatured: true,
      displayOrder: 3,
    },
    {
      categoryId: 3,
      nameRu: "Xbox Game Pass Ultimate 1 месяц",
      nameEn: "Xbox Game Pass Ultimate 1 Month",
      slug: "xbox-gpu-1-month",
      descriptionRu: "Xbox Game Pass Ultimate на 1 месяц. Доступ к сотням игр на Xbox и ПК.",
      descriptionEn: "Xbox Game Pass Ultimate for 1 month. Access to hundreds of games on Xbox and PC.",
      priceKopecks: 79900,
      originalPriceKopecks: 89900,
      characteristicsRu: "Цифровой код активации подписки Xbox Game Pass Ultimate.",
      deliveryMethod: "instant",
      deliveryTimeMinutes: 5,
      stock: 50,
      isFeatured: true,
      displayOrder: 4,
    },
  ];

  for (const prod of productData) {
    await db.insert(products).values(prod);
  }
  console.log("Products created");

  console.log("Seeding completed!");
  await connection.end();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
