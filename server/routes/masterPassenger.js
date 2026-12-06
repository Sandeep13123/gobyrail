import express from "express";
import protect from "../middleware/auth.js";

import {
    getPassengers,
    addPassenger,
    deletePassenger
} from "../controllers/masterPassengerController.js";

const router = express.Router();

router.get("/", protect, getPassengers);

router.post("/", protect, addPassenger);

router.delete("/:id", protect, deletePassenger);

export default router;