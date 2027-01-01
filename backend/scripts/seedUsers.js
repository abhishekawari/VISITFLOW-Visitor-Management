require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const users = [
  {
    name: process.env.ADMIN_NAME,
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    role: "Admin"
  },
  {
    name: process.env.SECURITY_NAME,
    email: process.env.SECURITY_EMAIL,
    password: process.env.SECURITY_PASSWORD,
    role: "Security"
  },
  {
    name: process.env.EMPLOYEE_NAME,
    email: process.env.EMPLOYEE_EMAIL,
    password: process.env.EMPLOYEE_PASSWORD,
    role: "Employee"
  }
];

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const user of users) {
      if (!user.name || !user.email || !user.password) {
        throw new Error(`Missing details for ${user.role}`);
      }

      const hashedPassword = await bcrypt.hash(user.password, 12);

      await User.findOneAndUpdate(
        { email: user.email.trim().toLowerCase() },
        {
          name: user.name.trim(),
          email: user.email.trim().toLowerCase(),
          password: hashedPassword,
          role: user.role
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true
        }
      );

      console.log(`${user.role} account updated successfully.`);
    }
  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedUsers();