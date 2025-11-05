// server/models/Vehicle.js
import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String },
    type: { type: String, enum: ["car", "bike"], required: true },

    // Support both names (your project used both in places)
    pricePerHour: { type: Number },  // preferred
    rentPerHour: { type: Number },   // legacy/fallback

    image: { type: String },
    imageUrl: { type: String },

    // Optional availability flag
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Vehicle", vehicleSchema);
