
import React from 'react';

function BookingConfirmation() {
  return (
    <div className="p-10 max-w-md mx-auto mt-24 bg-gradient-to-r from-green-100 via-green-50 to-green-100 border border-green-400 rounded-xl shadow-lg text-center animate-fadeIn">
      <svg
        className="mx-auto mb-6 w-20 h-20 text-green-600 drop-shadow-lg"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <h1 className="text-4xl font-extrabold text-green-700 mb-4 tracking-wide drop-shadow-md">
        Booking Confirmed!
      </h1>
      <p className="text-green-800 text-lg leading-relaxed mb-6 px-4">
        Thank you for your booking. We look forward to your stay! If you have any questions, feel free to contact us.
      </p>
      <button
        onClick={() => window.location.href = '/'}
        className="mt-4 inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1"
      >
        Back to Home
      </button>
    </div>
  );
}

export default BookingConfirmation;
