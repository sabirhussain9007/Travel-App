import express from 'express';
import Booking from '../models/Booking.js';
import { protect, verifyAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create a booking (authenticated users)
router.post('/', protect, async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, guests } = req.body;
    if (!hotelId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({ message: 'All booking fields are required' });
    }

    const booking = new Booking({
      user: req.user._id,
      hotel: hotelId,
      checkIn,
      checkOut,
      guests,
    });

    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating booking' });
  }
});

// Get all bookings (Admin only)
router.get('/', protect, verifyAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('hotel', 'name price');
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
});

// Get bookings for logged-in user
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('hotel', 'name price');
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching your bookings' });
  }
});

export default router;
