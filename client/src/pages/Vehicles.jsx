// src/pages/Vehicles.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/vehicles');
        const data = await res.json();
        setVehicles(data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <h1 className="text-3xl font-bold text-center mb-10">Available Vehicles</h1>

      {vehicles.length === 0 ? (
        <p className="text-center text-gray-500">No vehicles available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle._id}
              className="bg-white shadow-md rounded-xl overflow-hidden transform transition hover:scale-105"
            >
              <img
                src={vehicle.image || 'https://via.placeholder.com/400x200'}
                alt={vehicle.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{vehicle.name}</h2>
                <p className="text-gray-600">{vehicle.type}</p>
                <p className="text-gray-800 font-medium mt-2">
                  ₹{vehicle.pricePerHour}/hour
                </p>

                <Link
                  to={`/book/${vehicle._id}`}
                  className="block text-center mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Vehicles;
