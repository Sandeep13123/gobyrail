import express from "express";
import protect from "../middleware/auth.js";

import {
    addSearch,
    getSearchHistory,
    clearSearchHistory
} from "../controllers/searchHistoryController.js";

const router = express.Router();

router.post("/", protect, addSearch);

router.get("/", protect, getSearchHistory);

router.delete("/", protect, clearSearchHistory);

export default router;