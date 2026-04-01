const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");

// =================== SIGNUP ===================
router.post(
  "/signup",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("phone")
      .trim()
      .notEmpty()
      .withMessage("Phone number is required")
      .isMobilePhone("en-IN")
      .withMessage("Enter a valid phone number"),
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Enter a valid email address"),
    body("password")
      .trim()
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, phone, email, password } = req.body;

    try {
      // Check if user already exists
      const existingUser = await User.findOne({ $or: [{ phone }, { email }] });
      if (existingUser)
        return res
          .status(400)
          .json({ message: "Phone or email already registered" });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create new user
      const user = new User({ name, phone, email, password: hashedPassword });
      await user.save();

      // Generate token
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      // Send response with token + name + phone
      res.status(201).json({
        message: "User registered successfully",
        token,
        name: user.name,
        phone: user.phone,
      });
    } catch (err) {
      console.error("Signup error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  },
);

// =================== LOGIN ===================
router.post(
  "/login",
  [
    body("phone")
      .trim()
      .notEmpty()
      .withMessage("Phone number is required")
      .isMobilePhone("en-IN")
      .withMessage("Enter a valid phone number"),
    body("password").trim().notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { phone, password } = req.body;

    try {
      const user = await User.findOne({ phone });
      if (!user)
        return res.status(400).json({ message: "Invalid phone or password" });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ message: "Invalid phone or password" });

      // Generate JWT token
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.json({
        message: "Login successful",
        token,

        name: user.name,
        phone: user.phone,
      });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  },
);

module.exports = router;
