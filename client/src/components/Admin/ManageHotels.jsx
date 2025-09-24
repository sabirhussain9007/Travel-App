

import React, { useEffect, useState } from "react";
import { getHotels, createHotel, updateHotel, deleteHotel } from "../../services/api";

function ManageHotels() {
  const [hotels, setHotels] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    destination: "",
    location: "",
    rating: 0,
    reviewsCount: 0,
    amenities: [],
    availableRooms: 0,
    discount: 0,
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Search, Filter, Sort, Pagination
  const [search, setSearch] = useState("");
  const [filterDestination, setFilterDestination] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);
  const hotelsPerPage = 5;

  const fetchHotels = async () => {
    try {
      const data = await getHotels();
      setHotels(data);
    } catch {
      setError("Failed to fetch hotels");
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "amenities" ? value.split(",").map((a) => a.trim()) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      if (editingId) {
        await updateHotel(editingId, form);
        setSuccess("Hotel updated successfully!");
      } else {
        await createHotel(form);
        setSuccess("Hotel created successfully!");
      }
      setForm({
        name: "",
        description: "",
        price: "",
        imageUrl: "",
        destination: "",
        location: "",
        rating: 0,
        reviewsCount: 0,
        amenities: [],
        availableRooms: 0,
        discount: 0,
      });
      setEditingId(null);
      fetchHotels();
    } catch {
      setError("Failed to save hotel");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (hotel) => {
    setForm({
      name: hotel.name,
      description: hotel.description,
      price: hotel.price,
      imageUrl: hotel.imageUrl || "",
      destination: hotel.destination || "",
      location: hotel.location || "",
      rating: hotel.rating || 0,
      reviewsCount: hotel.reviewsCount || 0,
      amenities: hotel.amenities || [],
      availableRooms: hotel.availableRooms || 0,
      discount: hotel.discount || 0,
    });
    setEditingId(hotel._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;
    try {
      await deleteHotel(id);
      setSuccess("Hotel deleted successfully!");
      fetchHotels();
    } catch {
      setError("Failed to delete hotel");
    }
  };

  // Filter, Sort, Pagination Logic
  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterDestination ? hotel.destination === filterDestination : true)
  );

  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (sortBy === "priceAsc") return a.finalPrice - b.finalPrice;
    if (sortBy === "priceDesc") return b.finalPrice - a.finalPrice;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const totalPages = Math.ceil(sortedHotels.length / hotelsPerPage);
  const paginatedHotels = sortedHotels.slice(
    (page - 1) * hotelsPerPage,
    page * hotelsPerPage
  );

  // Calculate Final Price Preview
  const finalPrice =
    form.discount > 0
      ? form.price - (form.price * form.discount) / 100
      : form.price;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {editingId ? "Edit Hotel" : "Add New Hotel"}
      </h2>

      {error && <p className="text-red-600 mb-2">{error}</p>}
      {success && <p className="text-green-600 mb-2">{success}</p>}

      {/* 🏨 Hotel Form */}
      <form onSubmit={handleSubmit} className="mb-6 max-w-lg">
        <input
          type="text"
          name="name"
          placeholder="Hotel Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full mb-2"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="price"
          placeholder="Price per night"
          value={form.price}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="discount"
          placeholder="Discount (%)"
          value={form.discount}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        {form.price && (
          <p className="mb-2 text-sm">
            Final Price:{" "}
            <span className="font-semibold text-green-700">
              ${finalPrice || 0}
            </span>
          </p>
        )}
        <input
          type="text"
          name="imageUrl"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        {form.imageUrl && (
          <img
            src={form.imageUrl}
            alt="Preview"
            className="w-48 h-32 object-cover rounded mb-2"
          />
        )}
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={form.destination}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating (0-5)"
          value={form.rating}
          onChange={handleChange}
          min="0"
          max="5"
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="reviewsCount"
          placeholder="Number of Reviews"
          value={form.reviewsCount}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="amenities"
          placeholder="Amenities (comma separated)"
          value={form.amenities.join(", ")}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="availableRooms"
          placeholder="Available Rooms"
          value={form.availableRooms}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white py-2 px-4 rounded"
          >
            {loading ? "Saving..." : editingId ? "Update Hotel" : "Add Hotel"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({
                  name: "",
                  description: "",
                  price: "",
                  imageUrl: "",
                  destination: "",
                  location: "",
                  rating: 0,
                  reviewsCount: 0,
                  amenities: [],
                  availableRooms: 0,
                  discount: 0,
                });
              }}
              className="bg-gray-500 text-white py-2 px-4 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* 🔎 Search, Filter, Sort */}
      <div className="mb-4 max-w-lg space-y-2">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <select
          value={filterDestination}
          onChange={(e) => setFilterDestination(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">All Destinations</option>
          {[...new Set(hotels.map((h) => h.destination))].map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Sort By</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="name">Name (A-Z)</option>
          <option value="rating">Rating (High to Low)</option>
        </select>
      </div>

      {/* 📑 Hotel List */}
      <h2 className="text-2xl font-bold mb-4">Existing Hotels</h2>
      {paginatedHotels.length === 0 ? (
        <p>No hotels found.</p>
      ) : (
        <ul>
          {paginatedHotels.map((hotel) => (
            <li
              key={hotel._id}
              className="mb-4 border p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{hotel.name}</h3>
                <p>
                  ${hotel.finalPrice ?? hotel.price} / night{" "}
                  {hotel.discount > 0 && (
                    <span className="text-green-600 ml-1">
                      ({hotel.discount}% off)
                    </span>
                  )}
                </p>
                <p className="italic text-sm">
                  Rating: ⭐ {hotel.rating} ({hotel.reviewsCount} reviews)
                </p>
                <p className="italic text-sm">
                  Destination: {hotel.destination || "N/A"}
                </p>
                <p className="italic text-sm">
                  Location: {hotel.location || "N/A"}
                </p>
                {hotel.amenities?.length > 0 && (
                  <p className="text-sm">
                    Amenities: {hotel.amenities.join(", ")}
                  </p>
                )}
                <p className="text-sm">
                  Available Rooms: {hotel.availableRooms}
                </p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(hotel)}
                  className="bg-yellow-500 text-white py-1 px-3 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(hotel._id)}
                  className="bg-red-600 text-white py-1 px-3 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* 📑 Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded"
          >
            Prev
          </button>
          <span className="px-3 py-1">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ManageHotels;





