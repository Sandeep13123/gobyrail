import express from "express";
import protect from "../middleware/auth.js";

import {
    getFavouriteRoutes,
    addFavouriteRoute,
    deleteFavouriteRoute
} from "../controllers/favouriteRouteController.js";

const router = express.Router();

router.get("/", protect, getFavouriteRoutes);

router.post("/", protect, addFavouriteRoute);

router.delete("/:id", protect, deleteFavouriteRoute);

export default router;