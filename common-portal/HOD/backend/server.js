if (process.env.NODE_ENV !== 'production' || process.env.FORCE_PUBLIC_DNS === 'true') {
  try {
    require('dns').setServers(['1.1.1.1', '8.8.8.8']);
  } catch {
    // Keep platform default DNS if custom DNS cannot be set
  }
}
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/AntiGravity';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB successfully connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Routes
app.use('/api/hod', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Health check dummy route
app.get('/', (req, res) => {
  res.send('HOD API Server running...');
});

// Start Server
const server = app.listen(PORT, (err) => {
  if (err) return;
  console.log(`Server is running on port ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} is already in use. Stop the existing process on port ${PORT} or set a different PORT in .env.`
    );
    process.exit(1);
  }
  throw err;
});
