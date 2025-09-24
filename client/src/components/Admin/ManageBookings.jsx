
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [perPage] = useState(5);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/bookings");
      setBookings(response.data || []);
    } catch {
      setError("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // --- FILTER, SORT & PAGINATION ---
  const filtered = bookings.filter((b) => {
    const matchesSearch =
      b.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.hotel?.name?.toLowerCase().includes(search.toLowerCase()) ||
      b._id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || (b.status || "pending") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "latest")
      return new Date(b.createdAt) - new Date(a.createdAt);
    if (sort === "oldest")
      return new Date(a.createdAt) - new Date(b.createdAt);
    if (sort === "name")
      return (a.user?.name || "").localeCompare(b.user?.name || "");
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  // --- EXPORT TO CSV ---
  const exportToCSV = () => {
    const headers = ["Booking ID", "User", "Hotel", "Check-in", "Check-out", "Guests", "Status"];
    const rows = sorted.map((b) => [
      b._id,
      b.user?.name || "N/A",
      b.hotel?.name || "N/A",
      b.checkIn ? new Date(b.checkIn).toLocaleDateString() : "N/A",
      b.checkOut ? new Date(b.checkOut).toLocaleDateString() : "N/A",
      b.guests || "-",
      b.status || "pending"
    ]);

    const csvContent =
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bookings.csv";
    link.click();
  };

  // --- STATS ---
  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const cancelledCount = bookings.filter((b) => b.status === "cancelled").length;
  const pendingCount = bookings.filter((b) => !b.status || b.status === "pending").length;

  return (
    <div className="p-6">
      {/* Header + Stats */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold">Manage Bookings</h2>
        <div className="flex gap-3">
          <button
            onClick={fetchBookings}
            className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700"
          >
            Refresh
          </button>
          <button
            onClick={exportToCSV}
            className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-lg font-semibold text-blue-700">{bookings.length}</p>
          <p className="text-sm text-gray-600">Total Bookings</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-lg font-semibold text-green-700">{confirmedCount}</p>
          <p className="text-sm text-gray-600">Confirmed</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-lg font-semibold text-yellow-700">{pendingCount}</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg shadow-sm text-center sm:col-span-3">
          <p className="text-lg font-semibold text-red-700">{cancelledCount}</p>
          <p className="text-sm text-gray-600">Cancelled</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
        <input
          type="text"
          placeholder="Search by user, hotel, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full sm:w-64"
        />
        <div className="flex gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          >
            <option value="latest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="name">User Name</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {loading && <p className="text-gray-500">Loading bookings...</p>}
      {error && (
        <div className="text-red-600 mb-3">
          {error}{" "}
          <button
            onClick={fetchBookings}
            className="underline text-blue-600 ml-2"
          >
            Retry
          </button>
        </div>
      )}
      {!loading && paginated.length === 0 && (
        <p className="text-gray-500">No bookings found.</p>
      )}

      {paginated.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3 text-left">Booking ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Hotel</th>
                <th className="p-3 text-left">Check-in</th>
                <th className="p-3 text-left">Check-out</th>
                <th className="p-3 text-center">Guests</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-50">
                  <td className="p-3">{booking._id}</td>
                  <td className="p-3">{booking.user?.name || "N/A"}</td>
                  <td className="p-3">{booking.hotel?.name || "N/A"}</td>
                  <td className="p-3">
                    {booking.checkIn
                      ? new Date(booking.checkIn).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="p-3">
                    {booking.checkOut
                      ? new Date(booking.checkOut).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="p-3 text-center">{booking.guests || "-"}</td>
                  <td className="p-3 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {booking.status || "pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-4 gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ManageBookings;
