import { AppointmentModel, VehicleModel, getNextSequence } from "./models";
import {
  type Vehicle,
  type InsertVehicle,
  type Appointment,
  type InsertAppointment
} from "@shared/schema";

export interface IStorage {
  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: number): Promise<Vehicle | undefined>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: number, vehicle: Partial<InsertVehicle>): Promise<Vehicle | undefined>;

  // Appointments
  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByVehicle(vehicleId: number): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined>;
}

function sanitizeDoc<T>(doc: Record<string, unknown> | null | undefined): T | undefined {
  if (!doc) return undefined;
  const { _id: _discardId, ...rest } = doc;
  return rest as T;
}

export class DatabaseStorage implements IStorage {
  async getVehicles(): Promise<Vehicle[]> {
    const docs = await VehicleModel.find().sort({ id: 1 }).lean();
    return docs.map((doc: Record<string, unknown>) => sanitizeDoc<Vehicle>(doc)!).filter(Boolean);
  }

  async getVehicle(id: number): Promise<Vehicle | undefined> {
    const vehicle = await VehicleModel.findOne({ id }).lean();
    return sanitizeDoc<Vehicle>(vehicle);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = await getNextSequence("vehicles");
    const vehicle = await VehicleModel.create({
      ...insertVehicle,
      id,
      isSold: false,
      imageUrl: insertVehicle.imageUrl ?? "",
    });
    return sanitizeDoc<Vehicle>(vehicle.toObject())!;
  }

  async updateVehicle(id: number, updateData: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    const vehicle = await VehicleModel.findOneAndUpdate({ id }, updateData, {
      new: true,
    }).lean();
    return sanitizeDoc<Vehicle>(vehicle);
  }

  async getAppointments(): Promise<Appointment[]> {
    const docs = await AppointmentModel.find().sort({ id: 1 }).lean();
    return docs.map((doc: Record<string, unknown>) => sanitizeDoc<Appointment>(doc)!).filter(Boolean);
  }

  async getAppointmentsByVehicle(vehicleId: number): Promise<Appointment[]> {
    const docs = await AppointmentModel.find({ vehicleId }).sort({ id: 1 }).lean();
    return docs.map((doc: Record<string, unknown>) => sanitizeDoc<Appointment>(doc)!).filter(Boolean);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const id = await getNextSequence("appointments");
    const appointment = await AppointmentModel.create({
      ...insertAppointment,
      id,
      status: "pending",
    });
    return sanitizeDoc<Appointment>(appointment.toObject())!;
  }

  async updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined> {
    const appointment = await AppointmentModel.findOneAndUpdate(
      { id },
      { status },
      { new: true },
    ).lean();
    return sanitizeDoc<Appointment>(appointment);
  }
}

export class InMemoryStorage implements IStorage {
  private vehicles: Vehicle[] = [];
  private appointments: Appointment[] = [];
  private vehicleSeq = 0;
  private appointmentSeq = 0;

  async getVehicles(): Promise<Vehicle[]> {
    return [...this.vehicles].sort((a, b) => a.id - b.id);
  }

  async getVehicle(id: number): Promise<Vehicle | undefined> {
    return this.vehicles.find((vehicle) => vehicle.id === id);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    this.vehicleSeq += 1;
    const vehicle: Vehicle = {
      id: this.vehicleSeq,
      ...insertVehicle,
      imageUrl: insertVehicle.imageUrl ?? "",
      isSold: false,
    };
    this.vehicles.push(vehicle);
    return vehicle;
  }

  async updateVehicle(id: number, updateData: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    const existing = this.vehicles.find((vehicle) => vehicle.id === id);
    if (!existing) return undefined;
    Object.assign(existing, updateData);
    return existing;
  }

  async getAppointments(): Promise<Appointment[]> {
    return [...this.appointments].sort((a, b) => a.id - b.id);
  }

  async getAppointmentsByVehicle(vehicleId: number): Promise<Appointment[]> {
    return this.appointments
      .filter((appointment) => appointment.vehicleId === vehicleId)
      .sort((a, b) => a.id - b.id);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    this.appointmentSeq += 1;
    const appointment: Appointment = {
      id: this.appointmentSeq,
      status: "pending",
      ...insertAppointment,
    };
    this.appointments.push(appointment);
    return appointment;
  }

  async updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined> {
    const existing = this.appointments.find((appointment) => appointment.id === id);
    if (!existing) return undefined;
    existing.status = status;
    return existing;
  }
}

class StorageManager implements IStorage {
  private backend: IStorage;

  constructor(backend: IStorage) {
    this.backend = backend;
  }

  setBackend(backend: IStorage): void {
    this.backend = backend;
  }

  getVehicles(): Promise<Vehicle[]> {
    return this.backend.getVehicles();
  }

  getVehicle(id: number): Promise<Vehicle | undefined> {
    return this.backend.getVehicle(id);
  }

  createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    return this.backend.createVehicle(vehicle);
  }

  updateVehicle(id: number, vehicle: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    return this.backend.updateVehicle(id, vehicle);
  }

  getAppointments(): Promise<Appointment[]> {
    return this.backend.getAppointments();
  }

  getAppointmentsByVehicle(vehicleId: number): Promise<Appointment[]> {
    return this.backend.getAppointmentsByVehicle(vehicleId);
  }

  createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    return this.backend.createAppointment(appointment);
  }

  updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined> {
    return this.backend.updateAppointmentStatus(id, status);
  }
}

const storageManager = new StorageManager(new DatabaseStorage());

export const storage: IStorage = storageManager;

export function useInMemoryStorage(): void {
  storageManager.setBackend(new InMemoryStorage());
}
