
import mongoose from "mongoose";

export async function connectDB() {
  // Atlas is far away: this can take a few seconds
  console.log("Connecting to MongoDB...");

  const uri = process.env.MONGODB_URI;

  // Connect to the ebd-bnb database
  await mongoose.connect(uri, { dbName: "ebd-bnb" });

  console.log("Connected to MongoDB");
}
