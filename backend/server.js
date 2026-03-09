const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// database
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/temples', require('./routes/templeRoutes'));
app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/donations', require('./routes/donationRoutes'));

// health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5001;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
}

module.exports = app;
