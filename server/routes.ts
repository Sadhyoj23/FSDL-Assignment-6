import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Vehicles
  app.get(api.vehicles.list.path, async (req, res) => {
    const allVehicles = await storage.getVehicles();
    res.status(200).json(allVehicles);
  });

  app.get(api.vehicles.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const vehicle = await storage.getVehicle(id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.status(200).json(vehicle);
  });

  app.post(api.vehicles.create.path, async (req, res) => {
    try {
      const data = api.vehicles.create.input.parse(req.body);
      const vehicle = await storage.createVehicle(data);
      res.status(201).json(vehicle);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Appointments
  app.get(api.appointments.list.path, async (req, res) => {
    const allAppointments = await storage.getAppointments();
    res.status(200).json(allAppointments);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    try {
      // Coerce vehicleId from string to number if needed
      const bodySchema = api.appointments.create.input.extend({
        vehicleId: z.coerce.number()
      });
      const data = bodySchema.parse(req.body);
      const appointment = await storage.createAppointment(data);
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed data function to ensure we have something on first load
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingVehicles = await storage.getVehicles();
  if (existingVehicles.length === 0) {
    await storage.createVehicle({
      make: "Toyota",
      model: "Camry",
      year: 2019,
      price: 18500,
      mileage: 45000,
      condition: "Excellent",
      description: "Well maintained, single owner Toyota Camry. Perfect for daily commute.",
      imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80"
    });
    
    await storage.createVehicle({
      make: "Honda",
      model: "CR-V",
      year: 2021,
      price: 24000,
      mileage: 32000,
      condition: "Good",
      description: "Clean title, recent service, great gas mileage. Minor scratches on rear bumper.",
      imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"
    });

    await storage.createVehicle({
      make: "Harley-Davidson",
      model: "Iron 883",
      year: 2020,
      price: 8500,
      mileage: 6500,
      condition: "Excellent",
      description: "Like new condition motorcycle. Garage kept.",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80"
    });
  }
}
