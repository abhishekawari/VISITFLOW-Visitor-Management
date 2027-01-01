const express = require("express");
const router = express.Router();

const {
  register,
  login
} = require("../controllers/authController");

const {
  protect
} = require("../middleware/authMiddleware");

// Visitor Registration
router.post("/register", register);

// User Login
router.post("/login", login);

// Verify Logged-in User
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

module.exports = router;