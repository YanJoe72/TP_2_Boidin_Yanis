require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/userModel");

async function seedUsers() {
  try {
    await connectDB();

    const count = await User.countDocuments();

    if (count === 0) {
      await User.insertMany([
        {
          name: "Alice Martin",
          email: "alice@example.com",
          role: "admin",
          createdAt: "2024-01-15"
        },
        {
          name: "Lucas Bernard",
          email: "lucas@example.com",
          role: "user",
          createdAt: "2024-02-03"
        },
        {
          name: "Sarah Dupuis",
          email: "sarah@example.com",
          role: "user",
          createdAt: "2024-02-21"
        }
      ]);

      console.log("Utilisateurs initialises avec succes.");
    } else {
      console.log("La collection users contient deja des donnees.");
    }
  } catch (error) {
    console.error("Erreur pendant le seed :", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("Connexion MongoDB fermee.");
  }
}

seedUsers();
