import express from "express";

import {
    registerUser,
    loginUser,
    getProfile
} from "../controllers/authController.js";

import protect from "../middleware/auth.js";

const router = express.Router();

// Register
router.post("/signup", registerUser);

// Login
router.post("/login", loginUser);

// Logged in user profile
router.get("/profile", protect, getProfile);

export default router;