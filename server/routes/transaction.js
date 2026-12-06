import express from "express";
import protect from "../middleware/auth.js";
import {
    getTransactions,
    addTransaction
} from "../controllers/transactionController.js";

const router = express.Router();

router.get("/", protect, getTransactions);
router.post("/", protect, addTransaction);

export default router;