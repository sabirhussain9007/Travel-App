import React, { useState } from 'react';

function DestinationSearch({ onSearch }) {
  const [destination, setDestination] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(destination);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Enter destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button type="submit" className="mt-2 bg-blue-600 text-white py-2 px-4 rounded">
        Search
      </button>
    </form>
  );
}

export default DestinationSearch;
