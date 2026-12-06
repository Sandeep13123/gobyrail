import express from "express";

import protect from "../middleware/auth.js";

import {

createBooking,

myBookings,

cancelBooking

} from "../controllers/bookingController.js";

const router=express.Router();

router.post("/",protect,createBooking);

router.get("/my",protect,myBookings);

router.delete("/:id",protect,cancelBooking);

export default router;