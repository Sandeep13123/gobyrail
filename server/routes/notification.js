import express from "express";
import protect from "../middleware/auth.js";

import {
    getNotifications,
    addNotification,
    markAsRead
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", protect, getNotifications);

router.post("/", protect, addNotification);

router.put("/:id", protect, markAsRead);

export default router;