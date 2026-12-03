const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser ,getCurrentUser} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

// Register User
router.post("/register", registerUser);
// Login User
router.post("/login", loginUser);


// Logout User
router.post("/logout", protect, logoutUser);
// Get Current User
router.get("/current", protect, getCurrentUser);

module.exports = router;