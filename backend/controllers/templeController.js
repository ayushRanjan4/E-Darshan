const Temple = require('../models/Temple');

exports.createTemple = async (req, res) => {
  try {
    const temple = new Temple({ ...req.body, organizer: req.user._id });
    await temple.save();
    res.status(201).json(temple);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTemples = async (req, res) => {
  try {
    const temples = await Temple.find();
    res.json(temples);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ message: 'Temple not found' });
    res.json(temple);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ message: 'Temple not found' });
    // only organizer or admin
    if (req.user.role !== 'ADMIN' && !temple.organizer.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    Object.assign(temple, req.body);
    await temple.save();
    res.json(temple);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ message: 'Temple not found' });
    if (req.user.role !== 'ADMIN' && !temple.organizer.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    await temple.remove();
    res.json({ message: 'Temple removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
