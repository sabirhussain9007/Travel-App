// utils/hotelUtils.js
export const validateHotelData = (hotelData) => {
  const errors = [];
  
  // Required fields validation
  if (!hotelData.name || hotelData.name.trim().length < 2) {
    errors.push('Hotel name is required and must be at least 2 characters long');
  }
  
  if (!hotelData.description || hotelData.description.trim().length < 10) {
    errors.push('Description is required and must be at least 10 characters long');
  }
  
  if (!hotelData.category) {
    errors.push('Category is required');
  }
  
  if (!hotelData.address || !hotelData.address.street || !hotelData.address.city || !hotelData.address.country) {
    errors.push('Complete address information is required');
  }
  
  if (!hotelData.address.coordinates || !hotelData.address.coordinates.latitude || !hotelData.address.coordinates.longitude) {
    errors.push('Coordinates are required');
  }
  
  if (!hotelData.mainImage) {
    errors.push('Main image is required');
  }
  
  return errors;
};

export const formatHotelForResponse = (hotel) => {
  return {
    _id: hotel._id,
    name: hotel.name,
    description: hotel.description,
    shortDescription: hotel.shortDescription,
    category: hotel.category,
    starRating: hotel.starRating,
    priceRange: hotel.priceRange,
    averagePrice: hotel.averagePrice,
    discountPercentage: hotel.discountPercentage,
    mainImage: hotel.mainImage,
    images: hotel.images,
    address: hotel.address,
    locationDescription: hotel.locationDescription,
    proximity: hotel.proximity,
    contact: hotel.contact,
    amenities: hotel.amenities,
    restaurants: hotel.restaurants,
    policies: hotel.policies,
    rooms: hotel.rooms,
    rating: hotel.rating,
    reviewCount: hotel.reviewCount,
    availableRooms: hotel.availableRooms,
    isActive: hotel.isActive,
    isFeatured: hotel.isFeatured,
    isVerified: hotel.isVerified,
    tags: hotel.tags,
    createdAt: hotel.createdAt,
    updatedAt: hotel.updatedAt
  };
};

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};