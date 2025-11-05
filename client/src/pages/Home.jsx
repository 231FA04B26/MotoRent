import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold mb-4">Find Your Perfect Ride</h1>
          <p className="text-lg text-gray-100 mb-6">
            Rent bikes and cars easily with MotoRent. Affordable prices, trusted vehicles, and instant booking.
          </p>
          <Link
            to="/vehicles"
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Rent a Ride
          </Link>
        </div>
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://img.freepik.com/free-photo/yellow-car-road_144627-12153.jpg"
            alt="Car and Bike"
            className="w-full max-w-md rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-10 md:px-20 text-center bg-white">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Why Choose MotoRent?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-blue-700">Easy Booking</h3>
            <p className="text-gray-600">Book your ride instantly from any device with a simple, secure process.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-blue-700">Affordable Rates</h3>
            <p className="text-gray-600">We offer the best rental deals for cars and bikes across all cities.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2 text-blue-700">Trusted Vehicles</h3>
            <p className="text-gray-600">Every vehicle is well-maintained and inspected for safety and comfort.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
