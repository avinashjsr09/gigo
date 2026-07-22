const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const reelsRoutes = require('./routes/reels');
const creatorsRoutes = require('./routes/creators');
const messagesRoutes = require('./routes/messages');
const quotesRoutes = require('./routes/quotes');
const monetizationRoutes = require('./routes/monetization');
const analyticsRoutes = require('./routes/analytics');

const app = express();

app.use(cors());
app.use(express.json());

// GIGO API Routes
app.use('/api/auth', authRoutes);
app.use('/api/reels', reelsRoutes);
app.use('/api/creators', creatorsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/monetization', monetizationRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'GIGO Visual Marketplace API',
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('API Error:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

module.exports = app;
