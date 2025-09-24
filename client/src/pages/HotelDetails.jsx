
import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHotelById, createBooking } from "../services/api";
import BookingForm from "../components/BookingForm";
import AuthContext from "../context/AuthContext";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotel = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getHotelById(id);
        setHotel(data);
      } catch (err) {
        console.error("Error fetching hotel:", err);
        setError("Failed to load hotel details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  const handleBooking = async (bookingData) => {
    if (!user) {
      navigate("/login", { state: { from: `/hotels/${id}` } }); // Redirect back after login
      return;
    }

    try {
      await createBooking({ ...bookingData, userId: user._id });
      navigate("/booking-confirmation", { state: { hotel } });
    } catch (err) {
      console.error("Booking failed:", err);
      alert("Booking failed. Please try again.");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <svg
          className="animate-spin h-10 w-10 text-blue-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          ></path>
        </svg>
      </div>
    );

  if (error)
    return (
      <p className="p-6 text-red-600 text-center font-semibold">
        {error}
      </p>
    );

  if (!hotel)
    return (
      <p className="p-6 text-gray-600 text-center">
        Hotel not found
      </p>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Hotel Name */}
      <h1 className="text-3xl font-bold mb-4 text-gray-900">
        {hotel.name}
      </h1>

      {/* Hotel Image */}
      <img
        src={hotel.imageUrl || "https://via.placeholder.com/600x400?text=No+Image"}
        alt={hotel.name}
        className="w-full h-64 md:h-80 object-cover rounded-2xl shadow mb-6"
        onError={(e) => (e.target.src = "https://via.placeholder.com/600x400?text=No+Image")}
      />

      {/* Hotel Details */}
      <p className="mb-4 text-gray-700 leading-relaxed">
        {hotel.description}
      </p>
      {hotel.location && (
        <p className="mb-2 text-gray-600">
          📍 <span className="font-medium">{hotel.location}</span>
        </p>
      )}
      <p className="mb-4 text-lg font-semibold text-blue-700">
        💲 {hotel.price} / night
      </p>

      {/* Booking Form */}
      <BookingForm hotelId={hotel._id} onBookingSuccess={handleBooking} />
    </div>
  );
}

export default HotelDetails;

                      
