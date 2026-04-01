const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// ===== Routes =====
const authRoutes = require('./routes/auth'); // ✅ Add this
app.use('/api/auth', authRoutes);           // ✅ Add this

const trackingRoutes = require('./routes/tracking');
app.use('/api/user-tracking', trackingRoutes);
app.use('/api/tracking', trackingRoutes);

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));