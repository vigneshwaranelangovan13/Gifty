import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Sessions table for Google OAuth
export const sessions = pgTable("sessions", {
  sid: varchar("sid").primaryKey(),
  sess: text("sess").notNull(),
  expire: timestamp("expire").notNull(),
});

// Users table for Google OAuth users
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  profileImage: text("profile_image"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Gift registries (simplified)
export const registries = pgTable("registries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  isPublished: boolean("is_published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Gift items in registries
export const gifts = pgTable("gifts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  registryId: varchar("registry_id").references(() => registries.id).notNull(),
  title: text("title").notNull(),
  url: text("url"),
  price: decimal("price", { precision: 10, scale: 2 }),
  notes: text("notes"),
  imageUrl: text("image_url"),
  isPurchased: boolean("is_purchased").default(false),
  purchasedBy: text("purchased_by"),
  allowFunding: boolean("allow_funding").default(false),
  fundingGoal: decimal("funding_goal", { precision: 10, scale: 2 }).default("0.00"),
  fundingReceived: decimal("funding_received", { precision: 10, scale: 2 }).default("0.00"),
  upiQrCode: text("upi_qr_code"), // UPI QR code image URL
  upiId: text("upi_id"), // UPI ID like user@paytm
  category: text("category").default("marriage"), // gift category: marriage, birthday, baby-shower, christmas, diwali
  createdAt: timestamp("created_at").defaultNow(),
});

// Individual donations to gifts
export const donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  giftId: varchar("gift_id").references(() => gifts.id).notNull(),
  donorName: text("donor_name").notNull(),
  donorEmail: text("donor_email"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertRegistrySchema = createInsertSchema(registries).omit({
  id: true,
  slug: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
});

export const insertGiftSchema = createInsertSchema(gifts).omit({
  id: true,
  price: true,
  isPurchased: true,
  purchasedBy: true,
  fundingReceived: true,
  createdAt: true,
});

export const insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true,
});

export const updateRegistrySchema = createInsertSchema(registries).omit({
  id: true,
  slug: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
}).partial();

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Registry = typeof registries.$inferSelect;
export type InsertRegistry = z.infer<typeof insertRegistrySchema>;
export type UpdateRegistry = z.infer<typeof updateRegistrySchema>;
export type Gift = typeof gifts.$inferSelect;
export type InsertGift = z.infer<typeof insertGiftSchema>;
export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
