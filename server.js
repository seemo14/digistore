require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { initDatabase } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

async function start() {
  // Initialize database (async for sql.js)
  await initDatabase();

  // API routes
  app.use('/api/auth', require('./routes/api/auth'));
  app.use('/api/products', require('./routes/api/products'));
  app.use('/api/categories', require('./routes/api/categories'));
  app.use('/api/orders', require('./routes/api/orders'));
  app.use('/api/reviews', require('./routes/api/reviews'));
  app.use('/api/coupons', require('./routes/api/coupons'));
  app.use('/api/wishlist', require('./routes/api/wishlist'));
  app.use('/api/dashboard', require('./routes/api/dashboard'));
  app.use('/api/test-requests', require('./routes/api/test-requests'));
  app.use('/api/upload', require('./routes/api/upload'));

  // SPA fallback — serve index.html for all non-API routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });

  // Error handler
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`\u{1F680} DigiStore running at http://localhost:${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
