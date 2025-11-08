import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).unique(), // Nullable for email/password users
  name: text("name"),
  email: varchar("email", { length: 320 }).notNull().unique(), // Required and unique
  password: varchar("password", { length: 255 }), // For email/password authentication
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Product categories (e.g., Steam, PlayStation, Xbox, Mobile Games)
 */
export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  nameRu: varchar("nameRu", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 500 }),
  displayOrder: int("displayOrder").default(0).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

/**
 * Products (game cards, virtual services)
 */
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  categoryId: int("categoryId").notNull(),
  nameRu: varchar("nameRu", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  descriptionRu: text("descriptionRu"),
  descriptionEn: text("descriptionEn"),
  // Price in kopecks (1 RUB = 100 kopecks) to avoid decimal issues
  priceKopecks: int("priceKopecks").notNull(),
  // Original price for discount display
  originalPriceKopecks: int("originalPriceKopecks"),
  currency: varchar("currency", { length: 3 }).default("RUB").notNull(),
  imageUrl: varchar("imageUrl", { length: 500 }),
  thumbnailUrl: varchar("thumbnailUrl", { length: 500 }),
  // Product characteristics for Russian law compliance
  characteristicsRu: text("characteristicsRu"),
  characteristicsEn: text("characteristicsEn"),
  // Delivery method (instant, email, manual)
  deliveryMethod: mysqlEnum("deliveryMethod", ["instant", "email", "manual"]).default("instant").notNull(),
  // Estimated delivery time in minutes
  deliveryTimeMinutes: int("deliveryTimeMinutes").default(5).notNull(),
  stock: int("stock").default(0).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  displayOrder: int("displayOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Orders
 */
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  orderNumber: varchar("orderNumber", { length: 64 }).notNull().unique(),
  status: mysqlEnum("status", [
    "pending",      // Awaiting payment
    "paid",         // Payment confirmed
    "processing",   // Being processed
    "completed",    // Delivered
    "cancelled",    // Cancelled
    "refunded"      // Refunded
  ]).default("pending").notNull(),
  // Total amount in kopecks
  totalKopecks: int("totalKopecks").notNull(),
  currency: varchar("currency", { length: 3 }).default("RUB").notNull(),
  // Customer information
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerName: varchar("customerName", { length: 255 }),
  // Payment information
  paymentMethod: varchar("paymentMethod", { length: 64 }),
  paymentSystem: varchar("paymentSystem", { length: 64 }),
  paymentId: varchar("paymentId", { length: 255 }),
  paidAt: timestamp("paidAt"),
  // Delivery information
  deliveryEmail: varchar("deliveryEmail", { length: 320 }),
  deliveryData: text("deliveryData"),
  deliveredAt: timestamp("deliveredAt"),
  // Notes
  customerNote: text("customerNote"),
  adminNote: text("adminNote"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/**
 * Order items
 */
export const orderItems = mysqlTable("orderItems", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  productId: int("productId").notNull(),
  productNameRu: varchar("productNameRu", { length: 255 }).notNull(),
  productNameEn: varchar("productNameEn", { length: 255 }).notNull(),
  quantity: int("quantity").default(1).notNull(),
  // Price at time of purchase in kopecks
  priceKopecks: int("priceKopecks").notNull(),
  // Total for this item in kopecks
  totalKopecks: int("totalKopecks").notNull(),
  // Delivery code or key
  deliveryCode: text("deliveryCode"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

/**
 * Payment transactions
 */
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  paymentSystem: varchar("paymentSystem", { length: 64 }).notNull(),
  transactionId: varchar("transactionId", { length: 255 }).notNull(),
  amountKopecks: int("amountKopecks").notNull(),
  currency: varchar("currency", { length: 3 }).default("RUB").notNull(),
  status: mysqlEnum("status", [
    "pending",
    "processing",
    "completed",
    "failed",
    "refunded"
  ]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 64 }),
  // Raw callback data from payment system
  callbackData: text("callbackData"),
  errorMessage: text("errorMessage"),
  paidAt: timestamp("paidAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Shopping cart items
 */
export const cartItems = mysqlTable("cartItems", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;
