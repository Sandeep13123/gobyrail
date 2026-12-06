import express from "express";
import protect from "../middleware/auth.js";

import {
    getReminders,
    addReminder,
    deleteReminder
} from "../controllers/journeyReminderController.js";

const router = express.Router();

router.get("/", protect, getReminders);

router.post("/", protect, addReminder);

router.delete("/:id", protect, deleteReminder);

export default router;