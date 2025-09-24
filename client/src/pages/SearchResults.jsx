import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchHotels } from '../services/api';
import HotelListing from '../components/HotelListing';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults() {
  const query = useQuery();
  const destination = query.get('destination') || '';
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await searchHotels({ destination });
        setHotels(results);
      } catch {
        setError('Failed to fetch search results');
      } finally {
        setLoading(false);
      }
    };
    if (destination) fetchResults();
  }, [destination]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Search Results for "{destination}"</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {hotels.length === 0 && !loading && <p>No hotels found.</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {hotels.map((hotel) => (
          <HotelListing key={hotel._id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
