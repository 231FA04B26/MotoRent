import express from "express";
import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Create a new booking
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { vehicleId, startTime, endTime, totalHours, totalAmount } = req.body;

    // Validate required data
    if (!vehicleId || !startTime || !endTime || !totalHours || !totalAmount) {
      return res.status(400).json({ message: "All booking details are required." });
    }

    // Check if vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found." });
    }

    // Create booking
    const booking = new Booking({
      user: req.user.id, // user info from JWT
      vehicle: vehicleId,
      startTime,
      endTime,
      totalHours,
      totalAmount,
    });

    await booking.save();

    // Update vehicle availability
    await Vehicle.findByIdAndUpdate(vehicleId, { available: false });

    res.status(201).json({
      message: "✅ Booking successful!",
      booking,
    });
  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ message: "Error booking vehicle", error: error.message });
  }
});

// ✅ Get all bookings for the logged-in user
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("vehicle", "name brand type rentPerHour image")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Fetch Bookings Error:", error);
    res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
});

export default router;
