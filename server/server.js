const express = require("express");   // import express
const mongoose = require("mongoose"); // import mongoose for DB
const cors = require("cors");         // allow frontend to talk to backend
require("dotenv").config();           // load env variables

const app = express();

// Middleware
app.use(cors());           // enables CORS
app.use(express.json());   // allows backend to parse JSON bodies in requests

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)  // read connection string from .env
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.get("/", (req, res) => {
  res.send("Expense Tracker API running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
