import express from 'express';
import User from '../models/User.js';
import Gmuser from '../models/Gmuser.js';
import { protect, verifyAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all users (Admin only) - gets both regular and Google users
router.get('/', protect, verifyAdmin, async (req, res) => {
  try {
    // Get regular users
    const regularUsers = await User.find().select('-password');
    
    // Get Google users
    const googleUsers = await Gmuser.find().select('-password');
    
    // Combine both arrays
    const allUsers = [...regularUsers, ...googleUsers];
    
    res.json(allUsers);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Server error fetching users' });
  }
});

// Get user profile (authenticated) - searches both collections
router.get('/profile', protect, async (req, res) => {
  try {
    // Try to find user in regular users collection
    let user = await User.findById(req.user._id).select('-password');
    
    // If not found in regular users, try Google users collection
    if (!user) {
      user = await Gmuser.findById(req.user._id).select('-password');
    }
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
});

// Get user by ID (Admin only) - searches both collections
router.get('/:id', protect, verifyAdmin, async (req, res) => {
  try {
    let user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      user = await Gmuser.findById(req.params.id).select('-password');
    }
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error fetching user by ID:', err);
    res.status(500).json({ message: 'Server error fetching user' });
  }
});

// Update user profile (authenticated)
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, email } = req.body;
    
    // Determine which collection to update based on user type
    let user;
    if (req.user.googleId) {
      // This is a Google user
      user = await Gmuser.findByIdAndUpdate(
        req.user._id,
        { name, email },
        { new: true, runValidators: true }
      ).select('-password');
    } else {
      // This is a regular user
      user = await User.findByIdAndUpdate(
        req.user._id,
        { name, email },
        { new: true, runValidators: true }
      ).select('-password');
    }
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error updating profile:', err);
    
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

// Delete user (Admin only)
router.delete('/:id', protect, verifyAdmin, async (req, res) => {
  try {
    // Try to delete from regular users
    let user = await User.findByIdAndDelete(req.params.id);
    
    // If not found in regular users, try Google users
    if (!user) {
      user = await Gmuser.findByIdAndDelete(req.params.id);
    }
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Server error deleting user' });
  }
});

export default router;
