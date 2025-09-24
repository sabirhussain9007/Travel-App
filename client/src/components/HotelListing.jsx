
import React, { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function HotelListing({ hotel }) {
  // Hooks must be called unconditionally at top level
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  if (!hotel) return null;

  const {
    _id,
    name = "Unnamed Hotel",
    imageUrl,
    //description = "No description available.",
    price,
    category,
    location,
    destination,
    finalPrice,
    discount,
    rating = 0,
    reviewsCount = 0,
    amenities = [],
    availableRooms = 0,
  } = hotel;

  const locationText =
    [location, destination].filter(Boolean).join(", ") || "Unknown Location";

  const hotelImage =
    imageUrl ||
    "https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=No+Image";

  const hasDiscount = discount > 0 && finalPrice;

  // When user clicks a star (radio input)
  const handleStarClick = (starValue) => {
    setUserRating(starValue);
    // TODO: Save rating to backend or global state here
  };

  // Render 5 stars as radio inputs with labels styled as stars
  const renderStars = () => {
    return (
      <div className="flex space-x-1" role="radiogroup" aria-label="Hotel rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <React.Fragment key={star}>
            <input
              type="radio"
              id={`star-${star}`}
              name="rating"
              value={star}
              className="hidden"
              checked={userRating === star}
              onChange={() => handleStarClick(star)}
            />
            <label
              htmlFor={`star-${star}`}
              className={`cursor-pointer text-2xl select-none ${
                star <= (hoverRating || userRating || Math.round(rating))
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              aria-label={`${star} star`}
              role="radio"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleStarClick(star);
                }
              }}
            >
              ★
            </label>
          </React.Fragment>
        ))}
      </div>
    );
  };

  // Show hover rating if hovering, else user rating if set, else hotel rating rounded

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Hotel Image */}
      <div className="relative">
        <img
          src={hotelImage}
          alt={name}
          className="w-full h-48 object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=No+Image";
          }}
        />

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </div>
        )}
      </div>

      {/* Hotel Info */}
      <div className="p-4">
        {/* Name */}
        <h2 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">
          {name}
        </h2>

        {/* Location */}
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <i className="fas fa-map-marker-alt mr-1 text-blue-500"></i>
          <span className="line-clamp-1">{locationText}</span>
        </div>

        {/* Interactive Rating and Reviews */}
        <div className="flex items-center text-sm mb-3 space-x-2">
          {renderStars()}
          <span className="text-gray-600">
            {userRating > 0 ? userRating.toFixed(1) : rating.toFixed(1)} / 5
          </span>
          <span className="text-gray-600">({reviewsCount} reviews)</span>
        </div>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="mb-3 text-xs text-gray-600">
            <strong>Amenities:</strong> {amenities.join(", ")}
          </div>
        )}

        {/* Available Rooms */}
        <div className="mb-3 text-xs text-gray-600">
          <strong>Available Rooms:</strong> {availableRooms}
        </div>

        {/* Category */}
        {category && (
          <div className="mb-3 text-xs text-gray-500">
            <i className="fas fa-tag mr-1 text-gray-400"></i>
            {category}
          </div>
        )}

        {/* Description */}
        {/* <p className="text-gray-700 text-sm mb-4 line-clamp-2">{description}</p> */}

        {/* Price Section */}
        <div className="mb-4">
          {hasDiscount ? (
            <>
              <p className="text-sm text-gray-500 line-through">${price} / night</p>
              <p className="text-xl font-bold text-green-700">
                ${finalPrice.toFixed(2)}
                <span className="text-sm text-gray-500 font-normal"> / night</span>
              </p>
            </>
          ) : (
            <p className="text-xl font-bold text-gray-800">
              ${price}
              <span className="text-sm text-gray-500 font-normal"> / night</span>
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500 flex items-center">
            <i className="fas fa-info-circle mr-1"></i> Free cancellation
          </div>
          {_id && (
            <Link
              to={`/hotel/${_id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center text-sm"
            >
              View Details
              <i className="fas fa-arrow-right ml-2 text-xs"></i>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

HotelListing.propTypes = {
  hotel: PropTypes.shape({
    _id: PropTypes.string,
    name: PropTypes.string,
    imageUrl: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.number,
    category: PropTypes.string,
    location: PropTypes.string,
    destination: PropTypes.string,
    finalPrice: PropTypes.number,
    discount: PropTypes.number,
    rating: PropTypes.number,
    reviewsCount: PropTypes.number,
    amenities: PropTypes.arrayOf(PropTypes.string),
    availableRooms: PropTypes.number,
  }),
};

export default HotelListing;
