import React from 'react';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="space-y-4">
        <Link
          to="/admin/hotels"
          className="block bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700"
        >
          Manage Hotels
        </Link>
        <Link
          to="/admin/bookings"
          className="block bg-green-600 text-white py-3 px-6 rounded hover:bg-green-700"
        >
          Manage Bookings
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
