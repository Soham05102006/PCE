const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const aiRoutes = require('./routes/ai');
const leaderboardRoutes = require('./routes/leaderboard');

// Use routes
app.use('/api/ai', aiRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Eco Twin Simulator API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌍 Eco Twin Simulator Backend running on port ${PORT}`);
});
