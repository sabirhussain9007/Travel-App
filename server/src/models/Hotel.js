
import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true }, // Price per night
    imageUrl: { type: String },
    location: { type: String }, // e.g. street/city
    destination: { type: String, required: true, trim: true }, // e.g. country/city

    //  Extra Features 
    rating: { type: Number, min: 0, max: 5, default: 0 }, // average rating
    reviewsCount: { type: Number, default: 0 }, // total number of reviews
    amenities: [{ type: String }], // e.g. ["WiFi", "Pool", "Parking"]
    availableRooms: { type: Number, default: 0 }, // number of available rooms
    phone: { type: String }, // contact number
    email: { type: String }, // contact email
    website: { type: String }, // hotel website

    //  Discount/Offers
    discount: {
      type: Number, // percentage discount
      default: 0,
    },
    finalPrice: { type: Number }, // auto-calculated after discount
  },
  { timestamps: true }
);

//  Middleware to calculate final price after discount
hotelSchema.pre("save", function (next) {
  if (this.discount > 0) {
    this.finalPrice = this.price - (this.price * this.discount) / 100;
  } else {
    this.finalPrice = this.price;
  }
  next();
});

const Hotel = mongoose.model("Hotel", hotelSchema);
export default Hotel;
