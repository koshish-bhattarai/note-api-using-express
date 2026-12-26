import mongoose from "mongoose";
import config from "./index.js";

async function connectDB() {
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1); // stop the app if DB is unreachable
  }
}

export default connectDB;
