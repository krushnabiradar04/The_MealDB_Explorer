const express = require("express");
const cors = require("cors");
const mealsRoutes = require("./routes/meals");
require("dotenv").config();

const app = express();

// -------------------------------
//  Global Middlewares
// -------------------------------
app.use(cors());
app.use(express.json());

// -------------------------------
//  Health Check
// -------------------------------
app.get("/health", (req, res) =>
  res.json({ status: "OK", message: "TheMealDB Explorer API running" })
);

// -------------------------------
//  Routes
// -------------------------------
app.use("/api/meals", mealsRoutes);

// -------------------------------
//  404 Handler
// -------------------------------
app.use((req, res, next) => {
  return res.status(404).json({ error: "Route not found" });
});

// -------------------------------
//  Global Error Handler
// -------------------------------
app.use((err, req, res, next) => {
  console.error("Global Error:", err);
  return res.status(500).json({ error: "Internal Server Error" });
});

module.exports = app;
