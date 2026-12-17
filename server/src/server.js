import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
//import exerciseRoutes from './routes/exercises.js';
//import workoutRoutes from './routes/workouts.js';
import weightRoutes from './routes/weights.js';
//import statsRoutes from './routes/stats.js';

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'FitTrack API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
//app.use('/api/exercises', exerciseRoutes);
//app.use('/api/workouts', workoutRoutes);
app.use('/api/weights', weightRoutes);
//app.use('/api/stats', statsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });