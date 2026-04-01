// models/Tracking.js
const mongoose = require('mongoose');

const trackingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // must be `user`
  type: { type: String },
  page: { type: String },
  productId: { type: String },
  duration: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Tracking', trackingSchema);