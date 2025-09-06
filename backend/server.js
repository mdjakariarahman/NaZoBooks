import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import errorHandler from './middleware/error.js';

// Route imports
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/orders.js';
import profileRoutes from './routes/profile.js';

dotenv.config();

// Connect to database
connectDB();

const app = express();

// CORS Middleware - allow multiple frontends
const allowedOrigins = [
  'http://localhost:3000', // main frontend
  'http://localhost:3001', // admin frontend
  'http://localhost:5173'  // new React frontend
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

// Other Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/profile', profileRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'NaZoBooks Backend API is running...'
  });
});

// Error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
