import mongoose from "mongoose";

export async function dbconnect() {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URL);

    console.log("🟩 connection Successfully!!!");
  } catch (error) {
    throw new Error(error)
  }
}
