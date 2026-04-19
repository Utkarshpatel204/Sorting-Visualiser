import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.log("MONGO_URI not set. Using in-memory history storage.");
    return null;
  }

  try {
    await mongoose.connect(mongoUri, {
      dbName: process.env.MONGO_DB_NAME ?? "sorting-visualiser",
    });
    console.log("Connected to MongoDB.");
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.log("Falling back to in-memory history storage.");
    return null;
  }
};
