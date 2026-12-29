const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Create backend/.env using .env.example.");
  await mongoose.connect(uri, { dbName: "CampusLostFoundDB" });
  console.log("MongoDB connected: CampusLostFoundDB");
}

module.exports = connectDB;
