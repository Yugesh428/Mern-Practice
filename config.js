import mongoose from 'mongoose';

export async function connectToMongoDB() {
  try {
    const conn = await mongoose.connect(process.env.CONNECTION_STRING);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1); // stop app if DB fails
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  try {
    await mongoose.connection.close();
    console.log("MongoDB disconnected");
  } catch (err) {
    console.error("Error disconnecting:", err.message);
  }
}