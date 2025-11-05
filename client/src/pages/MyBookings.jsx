// src/pages/MyBookings.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const MyBookings = () => {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user || !token) return;

      try {
        const res = await fetch(`http://localhost:5000/api/bookings/user/${user._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        setBookings(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    fetchBookings();
  }, [user, token]);

  if (!user) {
    return <p className="text-center mt-10 text-gray-600">Please log in to view your bookings.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <h1 className="text-3xl font-bold text-center mb-10">My Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">No bookings found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white shadow-lg rounded-xl overflow-hidden transform transition hover:scale-105"
            >
              <img
                src={booking.vehicle?.image || 'https://via.placeholder.com/400x200'}
                alt={booking.vehicle?.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{booking.vehicle?.name}</h2>
                <p className="text-gray-600">{booking.vehicle?.type}</p>
                <p className="text-gray-800 mt-2 font-medium">
                  Hours: {booking.hours}
                </p>
                <p className="text-gray-800 font-semibold mt-1">
                  Total: ₹{booking.vehicle?.pricePerHour * booking.hours}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Booked on: {new Date(booking.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
