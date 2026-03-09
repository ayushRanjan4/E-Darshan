const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: String,
  location: String,
  coordinates: {
    lat: Number,
    lng: Number,
  },
  deity: String,
  openingHours: String,
  closingHours: String,
  poojaTypes: [
    {
      name: String,
      price: Number,
    },
  ],
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ratings: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Temple', templeSchema);
