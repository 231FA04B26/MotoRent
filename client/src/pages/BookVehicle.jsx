// src/pages/BookVehicle.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const BookVehicle = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [hours, setHours] = useState(1);
  const [message, setMessage] = useState("");

  // fetch single vehicle
  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/vehicles/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch vehicle");
        setVehicle(data);
      } catch (err) {
        console.error(err);
        setMessage("Error fetching vehicle details.");
      }
    };
    fetchVehicle();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please login to book a vehicle.");
      navigate("/login");
      return;
    }

    const hoursNum = Number(hours);

    try {
      const res = await fetch("http://localhost:5000/api/bookings/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          vehicleId: id,
          totalHours: hoursNum, // ✅ backend computes totals & times
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Booking successful!");
        setTimeout(() => navigate("/my-bookings"), 1200);
      } else {
        setMessage(data.message || "❌ Error booking vehicle");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Server error while booking.");
    }
  };

  if (!vehicle) {
    return <p className="text-center text-gray-500 mt-10">Loading vehicle...</p>;
  }

  const rate = vehicle.pricePerHour ?? vehicle.rentPerHour ?? 0;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form onSubmit={handleBooking} className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">{vehicle.name}</h2>
        <img
          src={vehicle.imageUrl || vehicle.image || "https://via.placeholder.com/400x200"}
          alt={vehicle.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <p className="text-gray-600 mb-2">{vehicle.type}</p>
        <p className="text-gray-800 font-semibold mb-4">₹{rate}/hour</p>

        <label className="block mb-2 font-medium">Enter hours:</label>
        <input
          type="number"
          min="1"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className="w-full border px-3 py-2 rounded-lg mb-4 focus:outline-none focus:ring focus:ring-blue-300"
          required
        />

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Confirm Booking
        </button>

        {message && <p className="text-center text-gray-700 mt-4 font-medium">{message}</p>}
      </form>
    </div>
  );
};

export default BookVehicle;
