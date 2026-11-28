import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/user.model.js";


const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);

  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Admin already exists");
  } else {
    await User.create({ email, password });
    console.log("Admin created");
  }
} catch (error) {
  console.error("Failed:", error.message);
} finally {
  await mongoose.disconnect();
}