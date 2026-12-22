const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config();

const mongoose = require("mongoose");
const Admin = require("./models/Admin");

const ADMIN_EMAIL = "u.meena37723@gmail.com";
const ADMIN_PASSWORD = "12345";
const ADMIN_NAME = "Super Admin";

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/AntiGravity");
    console.log("Connected to MongoDB");

    const existing = await Admin.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      existing.name = ADMIN_NAME;
      existing.password = ADMIN_PASSWORD;
      existing.role = "admin";
      existing.isVerified = true;
      await existing.save();
      console.log("✅ Admin credentials updated successfully!");
    } else {
      const admin = new Admin({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin",
        isVerified: true,
      });

      await admin.save();
      console.log("✅ Admin created successfully!");
    }

    console.log("   Email   :", ADMIN_EMAIL);
    console.log("   Password:", ADMIN_PASSWORD);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
