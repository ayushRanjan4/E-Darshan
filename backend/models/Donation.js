const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  amount: { type: Number, required: true },
  type: String,
  purpose: String,
  anonymous: { type: Boolean, default: false },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending',
  },
  receiptUrl: String,
  taxCertificate: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Donation', donationSchema);
