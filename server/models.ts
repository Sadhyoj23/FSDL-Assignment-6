import mongoose, { Schema, type Model } from "mongoose";

type CounterDoc = {
  name: string;
  sequence: number;
};

const counterSchema = new Schema<CounterDoc>(
  {
    name: { type: String, required: true, unique: true },
    sequence: { type: Number, required: true, default: 0 },
  },
  { versionKey: false },
);

export type VehicleDoc = {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  condition: string;
  description: string;
  imageUrl: string;
  isSold: boolean;
};

const vehicleSchema = new Schema<VehicleDoc>(
  {
    id: { type: Number, required: true, unique: true, index: true },
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    price: { type: Number, required: true },
    mileage: { type: Number, required: true },
    condition: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true, default: "" },
    isSold: { type: Boolean, required: true, default: false },
  },
  { versionKey: false },
);

export type AppointmentDoc = {
  id: number;
  vehicleId: number;
  userName: string;
  userEmail: string;
  userPhone: string;
  date: string;
  time: string;
  status: string;
};

const appointmentSchema = new Schema<AppointmentDoc>(
  {
    id: { type: Number, required: true, unique: true, index: true },
    vehicleId: { type: Number, required: true, index: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    userPhone: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, required: true, default: "pending" },
  },
  { versionKey: false },
);

const Counter = (mongoose.models.Counter as Model<CounterDoc>) || mongoose.model<CounterDoc>("Counter", counterSchema);
export const VehicleModel =
  (mongoose.models.Vehicle as Model<VehicleDoc>) || mongoose.model<VehicleDoc>("Vehicle", vehicleSchema);
export const AppointmentModel =
  (mongoose.models.Appointment as Model<AppointmentDoc>) ||
  mongoose.model<AppointmentDoc>("Appointment", appointmentSchema);

export async function getNextSequence(name: string): Promise<number> {
  const counter = await Counter.findOneAndUpdate(
    { name },
    { $inc: { sequence: 1 } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  ).lean();

  return counter?.sequence ?? 1;
}
