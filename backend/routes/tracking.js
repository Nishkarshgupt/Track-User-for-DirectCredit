const express = require('express');
const router = express.Router();
const Tracking = require('../models/Tracking');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Add tracking record
router.post('/add', auth, async (req, res) => {
  const { page, productId, type, duration } = req.body;
  try {
    const track = new Tracking({
      user: req.userId,
      page,
      productId,
      type,
      duration: duration || 0,
    });
    await track.save();
    res.json({ message: 'Tracking saved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all tracking (admin view) with user info
router.get('/all', auth, async (req, res) => {
  try {
    const tracks = await Tracking.find()
      .sort({ timestamp: -1 })
      .populate('user', 'name phone'); // populate user name & phone
    res.json(tracks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get logged-in user's tracking
router.get('/user', auth, async (req, res) => {
  try {
    const tracks = await Tracking.find({ user: req.userId })
      .sort({ timestamp: -1 })
      .populate('user', 'name phone'); // populate name & phone
    res.json(tracks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;