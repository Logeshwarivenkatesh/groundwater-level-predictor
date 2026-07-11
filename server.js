// server.js
// Entry point for the Groundwater Predictor backend API.

require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const predictionRoutes = require('./routes/predictionRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Connect to MongoDB Atlas
connectDB();

const app = express();

// ------------------------------------------------------------------
// Security & core middleware
// ------------------------------------------------------------------
app.use(helmet()); // sets secure HTTP headers

// Configure CORS to accept requests from frontend running on local development ports
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  process.env.CLIENT_URL,
].filter(Boolean); // Remove undefined/null values

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json({ limit: '10kb' })); // parse JSON bodies, cap payload size
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(mongoSanitize()); // strips $ and . from req.body/query/params to prevent NoSQL injection

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev')); // request logging in development
}

// ------------------------------------------------------------------
// Health check
// ------------------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Groundwater Predictor API is running.',
    timestamp: new Date().toISOString(),
  });
});

// ------------------------------------------------------------------
// Routes
// ------------------------------------------------------------------
app.use('/api/auth', authRoutes);
app.use('/api/predictions', predictionRoutes);
// Future modules will be mounted here, e.g.:
// app.use('/api/predictions', predictionRoutes);
// app.use('/api/admin', adminRoutes);

// ------------------------------------------------------------------
// Error handling (must be last)
// ------------------------------------------------------------------
app.use(notFound);
app.use(errorHandler);

const startServer = () => {
  const PORT = process.env.PORT || 5000;
  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });

  // Gracefully handle unhandled promise rejections instead of crashing silently.
  process.on('unhandledRejection', (err) => {
    console.error(`❌ Unhandled Rejection: ${err.message}`);
    server.close(() => process.exit(1));
  });

  return server;
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
