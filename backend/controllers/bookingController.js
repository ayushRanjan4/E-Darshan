const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');

// create booking
exports.createBooking = async (req, res) => {
  try {
    const { slot, temple, amount, poojaType } = req.body;
    // check slot availability
    const slotDoc = await DarshanSlot.findById(slot);
    if (!slotDoc || slotDoc.availableSeats <= 0) {
      return res.status(400).json({ message: 'Slot not available' });
    }
    slotDoc.availableSeats -= 1;
    if (slotDoc.availableSeats === 0) slotDoc.status = 'Full';
    await slotDoc.save();

    const booking = new Booking({
      user: req.user._id,
      temple,
      slot,
      poojaType,
      amount,
      status: 'Confirmed',
      paymentStatus: 'Paid',
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const query = {};
    if (req.user.role !== 'ADMIN') {
      query.user = req.user._id;
    }
    const bookings = await Booking.find(query).populate('temple slot');
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('temple slot');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (req.user.role !== 'ADMIN' && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    res.json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (req.user.role !== 'ADMIN' && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    booking.status = 'Cancelled';
    booking.paymentStatus = 'Refunded';
    await booking.save();
    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
