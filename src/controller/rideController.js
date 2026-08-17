const RideBooking = require("../models/rideModels");

exports.createRideBooking = async (req, res) => {
  try {
    const booking = await RideBooking.create(req.body);

    res.status(201).json({
      success: true,
      message: "Ride booking created successfully",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create ride booking",
      error: error.message,
    });
  }
};

exports.getRideBookings = async (req, res) => {
  try {
    const bookings = await RideBooking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch ride bookings",
      error: error.message,
    });
  }
};
