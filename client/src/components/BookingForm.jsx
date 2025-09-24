
import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function BookingForm({ hotel, hotelId, onBookingSuccess }) {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalCost, setTotalCost] = useState(0);

  const today = new Date();

  // calculate total cost using finalPrice or price as fallback
  useEffect(() => {
    if (!checkIn || !checkOut) {
      setTotalCost(0);
      return;
    }
    const nights = Math.ceil(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
    const nightlyRate = Number(hotel?.finalPrice ?? hotel?.price ?? 0);
    setTotalCost(nights > 0 ? nights * nightlyRate * Number(guests || 1) : 0);
  }, [checkIn, checkOut, guests, hotel]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!checkIn || !checkOut) {
      setError("Please select both check-in and check-out dates.");
      return;
    }
    if (checkIn >= checkOut) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    const guestsNum = Number(guests);
    if (!guestsNum || guestsNum < 1) {
      setError("At least one guest is required.");
      return;
    }

    // disable while processing
    setLoading(true);
    try {
      const bookingData = {
        hotelId,
        checkIn: checkIn.toISOString().split("T")[0],
        checkOut: checkOut.toISOString().split("T")[0],
        guests: guestsNum,
        estimatedTotal: totalCost,
      };

      // debug helper — remove or keep as needed
    
      console.log("Booking data:", bookingData);

      if (typeof onBookingSuccess !== "function") {
        throw new Error("Booking handler (onBookingSuccess) is not provided.");
      }

      await onBookingSuccess(bookingData);
    } catch (err) {
      // show clear message
      setError(err?.message || "Booking failed. Please try again.");
      console.error("Booking error:", err);

    } finally {
      setLoading(false);
    }
  };

  const isDisabled = loading || !checkIn || !checkOut || Number(guests) < 1;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto p-6">
      {/* LEFT: Booking Form */}
      <form onSubmit={handleSubmit} className="p-8 bg-white rounded-2xl shadow-xl border border-blue-100">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Book Your Stay</h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-blue-800 mb-2">Check-in Date</label>
          <DatePicker
            selected={checkIn}
            onChange={(date) => setCheckIn(date)}
            minDate={today}
            placeholderText="Select a check-in date"
            className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-blue-800 mb-2">Check-out Date</label>
          <DatePicker
            selected={checkOut}
            onChange={(date) => setCheckOut(date)}
            minDate={checkIn || today}
            placeholderText="Select a check-out date"
            className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-blue-800 mb-2">Guests</label>
          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => {
              const val = Number(e.target.value);
              setGuests(Number.isNaN(val) ? "" : Math.max(1, val));
            }}
            required
            className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {totalCost > 0 && (
          <p className="text-lg font-semibold text-green-700 mb-4 text-center">Total: ${totalCost.toFixed(2)}</p>
        )}

        {error && (
          <p className="text-red-600 text-center mb-4 font-semibold animate-pulse">{error}</p>
        )}

        <button
          type="submit"
          disabled={isDisabled}
          aria-disabled={isDisabled}
          className={`w-full py-3 rounded-lg text-white font-semibold transition ${
            isDisabled ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
          }`}
        >
          {loading ? "Booking..." : "Book Now"}
        </button>
      </form>

      {/* RIGHT: Hotel Details */}
      {hotel && (
        <div className="flex flex-col">
          <img
            src={hotel?.imageUrl || "https://via.placeholder.com/800x500?text=No+Image"}
            alt={hotel?.name || "Hotel Image"}
            className="w-full h-64 object-cover rounded-xl shadow-md mb-4"
          />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{hotel?.name}</h2>

          {(hotel?.location || hotel?.destination) && (
            <p className="flex items-center text-gray-600 mb-3">
              <i className="fas fa-map-marker-alt text-blue-500 mr-2" />
              {hotel?.location}
              {hotel?.destination && `, ${hotel.destination}`}
            </p>
          )}

          <p className="text-lg font-semibold text-blue-700">
            Price:{" "}
            {hotel?.discount > 0 ? (
              <>
                <span className="line-through text-gray-500">${hotel.price}</span>{" "}
                <span className="text-green-600">${hotel.finalPrice}</span> / night
              </>
            ) : (
              `$${hotel?.price} / night`
            )}
          </p>

          {hotel?.discount > 0 && <p className="text-green-600 font-medium mt-1">🎉 {hotel.discount}% OFF Today!</p>}

          {/* amenities, rating, description (optional) */}
          {hotel?.amenities?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {hotel.amenities.map((a, i) => (
                <span key={i} className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full">{a}</span>
              ))}
            </div>
          )}

          <p className="text-gray-700 mt-4">{hotel?.description}</p>
        </div>
      )}
    </div>
  );
}

export default BookingForm;
