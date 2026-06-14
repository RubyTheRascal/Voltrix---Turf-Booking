require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import routes
const turfRoutes = require('./routes/turfs');
const bookingRoutes = require('./routes/bookings');
const userRoutes = require('./routes/users');

// Configure static paths
const staticPath = path.join(__dirname, '..', 'views');
const imagesPath = path.join(__dirname, '..', 'images');
const stylesPath = path.join(__dirname, '..', 'styles');

// Initialize Express app
const app = express();

// --- Middleware ---
// Configure CORS
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin',
    'Cache-Control',
    'If-None-Match'
  ],
  exposedHeaders: ['ETag'],
  credentials: true,
  maxAge: 86400
}));

// Serve static files
app.use(express.static(staticPath));
app.use('/images', express.static(imagesPath));
app.use('/styles', express.static(stylesPath));
// Parse JSON requests (must come before mounting routes so req.body is populated)
app.use(express.json());

// Mount user routes after body parser
app.use('/api/users', userRoutes);

// (debug endpoints removed)

// --- Database Connection ---
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
app.use('/api/turfs', turfRoutes);
app.use('/api/bookings', bookingRoutes);

// (debug helper removed)

// Fallback route for SPA
// Serve SPA pages for any non-/api routes using a regex to avoid router token parsing issues
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(staticPath, 'booking.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
const server = require('http').createServer(app);

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
});

// Debug: print simple router stack summary after server starts
server.on('listening', () => {
  try {
    if (!app._router || !app._router.stack) return console.log('Router stack not available');
    console.log('Router stack length:', app._router.stack.length);
    app._router.stack.forEach((layer, idx) => {
      if (layer.route && layer.route.path) {
        console.log(idx, 'route:', Object.keys(layer.route.methods).join(','), layer.route.path);
      } else {
        console.log(idx, 'layer name:', layer.name);
      }
    });
  } catch (err) {
    console.error('Error printing router stack:', err);
  }
});