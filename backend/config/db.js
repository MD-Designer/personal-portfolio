
import mongoose from "mongoose";

export const dbConnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB Connected Successfully: ${conn.connection.host}`
    );

    console.log(`Database Name: ${conn.connection.name}`);

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);

    process.exit(1);
  }
};
