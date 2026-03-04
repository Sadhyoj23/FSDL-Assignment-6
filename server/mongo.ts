import mongoose from "mongoose";

let isConnected = false;

export async function connectMongoDB(): Promise<boolean> {
  if (isConnected) {
    return true;
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn("[database] MONGODB_URI is missing. Falling back to in-memory storage.");
    return false;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
  } catch (error) {
    console.warn("[database] MongoDB connection failed. Falling back to in-memory storage.");
    console.warn(error);
    return false;
  }

  isConnected = true;
  return true;
}
