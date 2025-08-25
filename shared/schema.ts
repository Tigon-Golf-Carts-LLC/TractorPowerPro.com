import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const equipment = pgTable("equipment", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  model: text("model").notNull(),
  type: text("type").notNull(), // 'skid-steer', 'backhoe', 'excavator'
  category: text("category").notNull(), // 'small', 'mid-size'
  description: text("description").notNull(),
  operatingWeight: integer("operating_weight").notNull(), // in lbs
  liftCapacity: integer("lift_capacity"), // in lbs, for skid steers
  digDepth: decimal("dig_depth", { precision: 4, scale: 1 }), // in ft, for backhoes
  imageUrl: text("image_url").notNull(),
  specifications: text("specifications").notNull(), // JSON string
  isAvailable: boolean("is_available").notNull().default(true),
  dailyRate: decimal("daily_rate", { precision: 8, scale: 2 }),
  weeklyRate: decimal("weekly_rate", { precision: 8, scale: 2 }),
  monthlyRate: decimal("monthly_rate", { precision: 8, scale: 2 }),
});

export const inquiries = pgTable("inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  equipmentType: text("equipment_type"),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertEquipmentSchema = createInsertSchema(equipment).omit({
  id: true,
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
});

export type Equipment = typeof equipment.$inferSelect;
export type InsertEquipment = z.infer<typeof insertEquipmentSchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
