const express = require("express");
const router = express.Router();

const { createRideBooking, getRideBookings } = require("../controller/rideController");

router.post("/create", createRideBooking);
router.get("/all", getRideBookings);

module.exports = router;
