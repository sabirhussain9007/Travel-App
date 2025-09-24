import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { OAuth2Client } from 'google-auth-library';
import Gmuser from '../models/Gmuser.js';
import fetch from 'node-fetch';

dotenv.config();

const router = express.Router();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

// Register new user
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = new User({ name, email, password });
    await user.save();

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
      token: generateToken(user),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login user
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
      token: generateToken(user),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Google Login - FIXED
router.post('/google-login', async (req, res) => {
    try {
        console.log('Received Google login request');
        
        const { token } = req.body;

        if (!token) {
            console.log('No token provided');
            return res.status(400).json({ message: 'Google ID token is required' });
        }

        console.log('Verifying ID token...');
        
        // Verify the ID token
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { name, email, sub: googleId, picture } = payload;
        
        console.log('User authenticated:', { name, email });

        // Check if user exists in Gmuser collection
        let gmuser = await Gmuser.findOne({ email });

        if (!gmuser) {
            console.log('Creating new user...');
            gmuser = new Gmuser({ 
                googleId, 
                email, 
                name,
                avatar: picture 
            });
            await gmuser.save();
            console.log('New user created:', gmuser._id);
        }

        const jwtToken = generateToken(gmuser);

        res.status(200).json({ 
            token: jwtToken, 
            user: { 
                id: gmuser._id, 
                name: gmuser.name, 
                email: gmuser.email,
                avatar: gmuser.avatar || picture
            } 
        });

    } catch (error) {
        console.error('Google Login Error:', error);
        
        if (error.message.includes('Wrong number of segments')) {
            return res.status(400).json({ message: 'Invalid token format. Please use Google ID token.' });
        }
        
        if (error.message.includes('Token used too late')) {
            return res.status(400).json({ message: 'Token has expired' });
        }
        
        res.status(400).json({ message: 'Google authentication failed' });
    }
});





export default router;