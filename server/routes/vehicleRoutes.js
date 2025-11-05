// routes/vehicleRoutes.js
import express from "express";
import Vehicle from "../models/Vehicle.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ➕ Add a new vehicle (for admin, will secure later)
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const vehicle = new Vehicle(req.body);
    await vehicle.save();
    res.status(201).json({ message: "Vehicle added successfully", vehicle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding vehicle" });
  }
});

// ✅ Get all vehicles
router.get("/", async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.status(200).json(vehicles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching vehicles" });
  }
});

// ✅ Get single vehicle by ID
// routes/vehicleRoutes.js
router.get("/:id", async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.json(vehicle);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching vehicle" });
  }
});


export default router;
