import express from 'express';
import auth from '../middleware/auth.js';
import Pet from '../models/Pet.js';

const router = express.Router();

// Get all pets for logged-in user
router.get('/', auth, async (req, res) => {
    try {
        const pets = await Pet.find({ owner: req.user.userId });
        res.json(pets);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add a new pet
router.post('/', auth, async (req, res) => {
    try {
        const { name, breed, age } = req.body;
        const newPet = new Pet({
            name,
            breed,
            age,
            owner: req.user.userId
        });
        const pet = await newPet.save();
        res.status(201).json(pet);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
