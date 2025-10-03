const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Database Connection
testConnection();

// Routes
const bookingsRoutes = require('./routes/bookingsRoutes');
const workersRoutes = require('./routes/workersRoutes');
const statsRoutes = require('./routes/statsRoutes');
const visitorsRoutes = require('./routes/visitorsRoutes');

app.use('/api/bookings', bookingsRoutes);
app.use('/api/workers', workersRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/visitors', visitorsRoutes);

// Root Route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Live Dashboard API is Running',
    version: '2.0.0',
    database: 'MySQL',
    endpoints: {
      bookings: '/api/bookings',
      workers: '/api/workers',
      stats: '/api/stats',
      visitors: '/api/visitors',
    }
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 API available at: http://localhost:${PORT}`);
});
