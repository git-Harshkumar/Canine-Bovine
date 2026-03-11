import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import petRoutes from './routes/pet.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);

app.get('/', (req, res) => {
    res.send('Canine Bovine API is running...');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
