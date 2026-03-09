const Donation = require('../models/Donation');

exports.createDonation = async (req, res) => {
  try {
    const donation = new Donation({
      ...req.body,
      user: req.user ? req.user._id : null,
      paymentStatus: 'Paid',
    });
    await donation.save();
    res.status(201).json(donation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDonations = async (req, res) => {
  try {
    const query = {};
    if (req.user && req.user.role !== 'ADMIN') {
      query.user = req.user._id;
    }
    const donations = await Donation.find(query).populate('temple');
    res.json(donations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDonationById = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id).populate('temple');
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    if (req.user && req.user.role !== 'ADMIN' && !donation.user.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    res.json(donation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// update & delete only for admin
exports.updateDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    Object.assign(donation, req.body);
    await donation.save();
    res.json(donation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    await donation.remove();
    res.json({ message: 'Donation removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
