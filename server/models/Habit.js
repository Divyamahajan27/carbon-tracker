const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  commute: { type: String, enum: ['walk', 'cycle', 'bike', 'car', 'bus', 'auto', 'none'], default: 'none' },
  meal: { type: String, enum: ['veg', 'chicken', 'beef', 'mixed'], default: 'veg' },
  printing: { type: Number, default: 0 },
  electricity: { type: Number, default: 0 },
  totalCO2: { type: Number, required: true }
});

module.exports = mongoose.model('Habit', habitSchema);
