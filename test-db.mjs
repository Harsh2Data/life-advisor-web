import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("❌ MONGODB_URI is not set");
  process.exit(1);
}

console.log("🔗 Connecting to:", uri.replace(/:([^@]+)@/, ":****@"));

try {
  await mongoose.connect(uri, { tls: true, serverSelectionTimeoutMS: 8000 });
  console.log("✅ MongoDB connected successfully!");
  await mongoose.disconnect();
} catch (err) {
  console.error("❌ Connection failed:", err.message);
}
