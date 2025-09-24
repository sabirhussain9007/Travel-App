import express from 'express';
import Hotel from '../models/Hotel.js';
import { protect, verifyAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create a new hotel (Admin only)
router.post('/', protect, verifyAdmin, async (req, res) => {
  try {
    const newHotel = new Hotel(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating hotel' });
  }
});

// Get all hotels
router.get('/', async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching hotels' });
  }
});




// Search hotels by destination


router.get('/search', async (req, res) => {
  try {
    const { destination } = req.query;
    if (!destination) return res.status(400).json({ message: 'Destination required' });

    const hotels = await Hotel.find({
      destination: { $regex: destination, $options: 'i' }, // search by destination field
    });

    res.json(hotels);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error searching hotels' });
  }
});





// Get a specific hotel by ID
router.get('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json(hotel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching hotel' });
  }
});

// Update a hotel (Admin only)
router.put('/:id', protect, verifyAdmin, async (req, res) => {
  try {
    const updatedHotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedHotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json(updatedHotel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating hotel' });
  }
});

// Delete a hotel (Admin only)
router.delete('/:id', protect, verifyAdmin, async (req, res) => {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!deletedHotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json({ message: 'Hotel deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting hotel' });
  }
});

export default router;
