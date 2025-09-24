
import React, { useState } from 'react';
import { searchHotels } from '../services/api';
import HotelListing from '../components/HotelListing';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Home = () => {
  const [destination, setDestination] = useState('');
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (destination) => {
    if (!destination) {
      setHotels([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const results = await searchHotels({ destination });
      setHotels(results);
    } catch {
      setError('Failed to search hotels');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(destination.trim());
  };

  return (
    <>
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <img
          src="https://picsum.photos/seed/hero/1920/1080"
          alt="Exotic travel destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 text-center px-4 w-full max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            Find Your Next Stay
          </h1>
          <p className="text-lg md:text-xl mb-8 drop-shadow-md">
            Search deals on hotels, homes, and much more...
          </p>
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white rounded-full p-2 shadow-2xl flex items-center"
          >
            <div className="relative w-full">
              {/* Removed SearchIcon here */}
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where are you going?"
                className="w-full h-12 pl-4 pr-4 text-gray-800 bg-transparent focus:outline-none"
              />
            </div>
            <button
  type="submit"
  className="bg-blue-500 hover:bg-brand-dark text-white font-semibold rounded-full px-6 py-3 transition duration-300 flex items-center gap-2 flex-shrink-0"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
    />
  </svg>
  Search
</button>

          </form>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {loading && <LoadingSpinner />}
        {error && <p className="text-red-600">{error}</p>}





        {!loading && !error && hotels.length === 0 && hasSearched && (
  <p className="max-w-md mx-auto mt-6 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg shadow-sm text-center flex items-center justify-center space-x-2">
    <svg
      className="w-5 h-5 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728"></path>
    </svg>
    <span>No hotels found for this destination.</span>
  </p>
)}

{!loading && !error && hotels.length === 0 && !hasSearched && (
  <p className="max-w-md mx-auto mt-6 p-4 bg-blue-100 text-blue-700 border border-blue-300 rounded-lg shadow-sm text-center flex items-center justify-center space-x-2">
    <svg
      className="w-5 h-5 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"></path>
    </svg>
    <span>Please enter a destination to search for hotels.</span>
  </p>
)}





        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {hotels.map((hotel) => (
            <HotelListing key={hotel._id} hotel={hotel} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;


