require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Incident = require('./models/Incident');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// UPDATED DB Connect 🎉
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("✅ SafeTourist Panic API is running.");
});

// Panic logging route
app.post('/panic', async (req, res) => {
  try {
    const { email, latitude, longitude, riskLevel } = req.body;

    if (!email || !latitude || !longitude || !riskLevel) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const incident = new Incident({ email, latitude, longitude, riskLevel });
    await incident.save();

    res.status(201).json({ message: "🚨 Incident Logged Successfully", data: incident });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});