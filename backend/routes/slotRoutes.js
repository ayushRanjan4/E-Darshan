const express = require('express');
const router = express.Router();
const {
  createSlot,
  getSlots,
  getSlotById,
  updateSlot,
  deleteSlot,
} = require('../controllers/slotController');
const { protect, authorize } = require('../middleware/auth');

router.route('/').get(getSlots).post(protect, authorize('ORGANIZER', 'ADMIN'), createSlot);
router
  .route('/:id')
  .get(getSlotById)
  .put(protect, authorize('ORGANIZER', 'ADMIN'), updateSlot)
  .delete(protect, authorize('ORGANIZER', 'ADMIN'), deleteSlot);

module.exports = router;