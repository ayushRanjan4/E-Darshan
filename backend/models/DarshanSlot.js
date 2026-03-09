const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  capacity: { type: Number, default: 0 },
  availableSeats: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Available', 'Full', 'Cancelled'],
    default: 'Available',
  },
  poojaType: String,
  price: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('DarshanSlot', slotSchema);
