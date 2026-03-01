import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Routes
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import homeworkRoutes from './routes/homeworkRoutes.js';

// Load env variables FIRST
dotenv.config();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// =======================
// Middleware
// =======================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// =======================
// MongoDB Connection
// =======================

if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in .env');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('⚠️ Server will continue running without database connection');
    // Don't exit - allow server to run for health check and static files
  });

// =======================
// Routes
// =======================

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/homework', homeworkRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// =======================
// 404 Handler
// =======================

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// =======================
// Global Error Handler
// =======================

app.use((err, req, res, next) => {
  console.error('🔥 Server Error:', err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

// =======================
// Start Server
// =======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});