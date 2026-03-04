import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  price: integer("price").notNull(),
  mileage: integer("mileage").notNull(),
  condition: text("condition").notNull(), // e.g. Excellent, Good, Fair
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  isSold: boolean("is_sold").default(false).notNull(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").notNull(),
  userName: text("user_name").notNull(),
  userEmail: text("user_email").notNull(),
  userPhone: text("user_phone").notNull(),
  date: text("date").notNull(), // YYYY-MM-DD
  time: text("time").notNull(), // HH:MM
  status: text("status").default("pending").notNull(), // pending, confirmed, cancelled
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({ id: true, isSold: true });
export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true, status: true });

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
