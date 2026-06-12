const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const MONGODB_URI = "mongodb://localhost:27017/marketplace";

const seedSeller = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    const sellerEmail = "seller@example.com";
    const existingUser = await User.findOne({ email: sellerEmail });

    if (existingUser) {
      console.log("Seller already exists. Updating role to 'seller'...");
      existingUser.role = "seller";
      await existingUser.save();
    } else {
      console.log("Creating new seller user...");
      await User.create({
        name: "Premium Merchant",
        email: sellerEmail,
        password: "password123",
        role: "seller"
      });
    }

    console.log("Seeding successful!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedSeller();
