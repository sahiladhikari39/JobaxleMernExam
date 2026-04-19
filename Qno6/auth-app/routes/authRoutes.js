const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");

// public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// protected route
router.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "User profile accessed", user: req.user });
});

module.exports = router;