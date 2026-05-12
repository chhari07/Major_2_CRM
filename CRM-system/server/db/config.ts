import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function connectDB(): Promise<void> {
  try {
    const MONGODB_URL = process.env.MONGODB_URL;

    if (!MONGODB_URL) {
      throw new Error("❌ MONGODB_URL is missing in .env");
    }

    await mongoose.connect(MONGODB_URL);

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ DB Error:", error);
    process.exit(1);
  }
}

export default connectDB;