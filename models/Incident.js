// models/Incident.js

const mongoose = require('mongoose');

const IncidentSchema = new mongoose.Schema({
  email: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  riskLevel: { type: String, required: true },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Incident', IncidentSchema);