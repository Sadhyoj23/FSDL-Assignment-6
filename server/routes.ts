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
  if (existingVehicles.length <= 3) {
    const additionalVehicles = [
      { make: "BMW", model: "3 Series", year: 2021, price: 35000, mileage: 15000, condition: "Excellent", description: "Premium luxury sedan with low mileage.", imageUrl: "/cars/bmw3.png" },
      { make: "Audi", model: "A4", year: 2020, price: 31000, mileage: 22000, condition: "Good", description: "Stylish and tech-packed Audi A4.", imageUrl: "/cars/audia4.png" },
      { make: "Mercedes-Benz", model: "C-Class", year: 2019, price: 29000, mileage: 35000, condition: "Excellent", description: "The gold standard of luxury sedans.", imageUrl: "/cars/mercedesc.png" },
      { make: "Tesla", model: "Model 3", year: 2022, price: 38000, mileage: 10000, condition: "Excellent", description: "Full electric performance and tech.", imageUrl: "/cars/tesla3.png" },
      { make: "Ford", model: "Mustang", year: 2018, price: 25000, mileage: 48000, condition: "Good", description: "Iconic American muscle car.", imageUrl: "/cars/mustang.png" },
      { make: "Chevrolet", model: "Silverado", year: 2020, price: 32000, mileage: 28000, condition: "Excellent", description: "Powerful truck for work and play.", imageUrl: "/cars/silverado.png" },
      { make: "Jeep", model: "Wrangler", year: 2021, price: 36000, mileage: 12000, condition: "Excellent", description: "Off-road ready adventure vehicle.", imageUrl: "/cars/wrangler.png" },
      { make: "Subaru", model: "Outback", year: 2019, price: 22000, mileage: 55000, condition: "Good", description: "Reliable family crossover for all terrains.", imageUrl: "/cars/subaru.png" },
      { make: "Mazda", model: "CX-5", year: 2020, price: 24500, mileage: 30000, condition: "Excellent", description: "Spirit of motion in a practical SUV.", imageUrl: "/cars/mazda.png" },
      { make: "Volkswagen", model: "Golf GTI", year: 2021, price: 28000, mileage: 18000, condition: "Excellent", description: "The original hot hatch.", imageUrl: "/cars/golfgti.png" },
      { make: "Yamaha", model: "MT-07", year: 2022, price: 7800, mileage: 2000, condition: "Excellent", description: "Agile and powerful bike.", imageUrl: "/bikes/mt07.png" },
      { make: "Kawasaki", model: "Ninja 400", year: 2021, price: 5200, mileage: 4500, condition: "Excellent", description: "Perfect entry-level sport bike.", imageUrl: "/bikes/ninja400.png" },
      { make: "Ducati", model: "Monster", year: 2019, price: 9500, mileage: 8000, condition: "Good", description: "Italian style and performance.", imageUrl: "/bikes/duacti.png" },
      { make: "Triumph", model: "Bonneville T100", year: 2020, price: 10500, mileage: 3000, condition: "Excellent", description: "Modern classic with timeless appeal.", imageUrl: "/bikes/triumph.png" },
      { make: "Suzuki", model: "Hayabusa", year: 2022, price: 17000, mileage: 1500, condition: "Excellent", description: "Ultimate performance machine.", imageUrl: "/bikes/hyabusa.png" }
    ];

    for (const vehicle of additionalVehicles) {
      await storage.createVehicle(vehicle);
    }
  }
}
