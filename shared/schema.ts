import { z } from "zod";

export const vehicleSchema = z.object({
  id: z.number(),
  make: z.string(),
  model: z.string(),
  year: z.number(),
  price: z.number(),
  mileage: z.number(),
  condition: z.string(),
  description: z.string(),
  imageUrl: z.string(),
  isSold: z.boolean(),
});

export const appointmentSchema = z.object({
  id: z.number(),
  vehicleId: z.number(),
  userName: z.string(),
  userEmail: z.string().email(),
  userPhone: z.string(),
  date: z.string(),
  time: z.string(),
  status: z.string(),
});

export const insertVehicleSchema = vehicleSchema.omit({ id: true, isSold: true });
export const insertAppointmentSchema = appointmentSchema.omit({
  id: true,
  status: true,
});

export type Vehicle = z.infer<typeof vehicleSchema>;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

export type Appointment = z.infer<typeof appointmentSchema>;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
