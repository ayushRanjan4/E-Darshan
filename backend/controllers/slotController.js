const DarshanSlot = require('../models/DarshanSlot');

exports.createSlot = async (req, res) => {
  try {
    const slot = new DarshanSlot(req.body);
    await slot.save();
    res.status(201).json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSlots = async (req, res) => {
  try {
    const query = {};
    if (req.query.temple) query.temple = req.query.temple;
    const slots = await DarshanSlot.find(query);
    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSlotById = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    Object.assign(slot, req.body);
    await slot.save();
    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    await slot.remove();
    res.json({ message: 'Slot removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
