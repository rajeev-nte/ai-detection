import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import morgan from 'morgan';
import axios from 'axios';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';

import connectDB from './config/mongodb.js';

import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import detectRoutes from './routes/detectRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// ── MongoDB Connection ─────────────────────────────
connectDB();

// ── Allowed Frontend Origins ──────────────────────
const allowedOrigins = ['http://localhost:5173'];

// ── Middlewares ───────────────────────────────────
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(morgan('dev'));

// Rate Limit → 100 requests / 15 minutes
app.use(
  '/api/',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

// ── Routes ────────────────────────────────────────
app.get('/', (req, res) => {
  res.send('API working fine');
});

// Auth Routes
app.use('/api/auth', authRouter);

// User Routes
app.use('/api/user', userRouter);

// Contact Routes
app.use('/api/contact', contactRoutes);

// AI Detection Routes
app.use('/api/detect', detectRoutes);

// Health Check Route (FastAPI Connection Check)
app.get('/api/health', async (req, res) => {
  try {
    const { data } = await axios.get(
      `${process.env.FASTAPI_URL}/health`,
      { timeout: 4000 }
    );

    res.json({
      gateway: 'ok',
      engine: data
    });

  } catch (error) {
    res.status(503).json({
      gateway: 'ok',
      engine: 'unreachable'
    });
  }
});

// ── Global Error Handler ──────────────────────────
app.use((err, req, res, next) => {
  console.error(err.message);

  const status = err.response?.status || err.status || 500;

  const detail =
    err.response?.data ||
    err.message ||
    'Server Error';

  res.status(status).json({
    success: false,
    error: detail
  });
});

// ── Server Start ──────────────────────────────────
app.listen(PORT, () => {
  console.log(`
Server running → http://localhost:${PORT}
FastAPI URL → ${process.env.FASTAPI_URL}
  `);
});