import express from "express";
import protect from "../middleware/auth.js";
import {
    getWallet,
    addMoney,
    debitMoney
} from "../controllers/walletController.js";
const router = express.Router();

router.get("/", protect, getWallet);
router.post("/credit", protect, addMoney);
router.post("/debit", protect, debitMoney);
export default router;