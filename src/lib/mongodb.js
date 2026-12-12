import mongoose from "mongoose";

const globalForMongoose = globalThis;

export async function connectDB() {
  if (!process.env.MONGODB_URI) return null;
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!globalForMongoose.mongoosePromise) {
    globalForMongoose.mongoosePromise = mongoose.connect(process.env.MONGODB_URI);
  }
  await globalForMongoose.mongoosePromise;
  return mongoose.connection;
}
