const express = require('express');
const router = express.Router();
const {
  createTemple,
  getTemples,
  getTempleById,
  updateTemple,
  deleteTemple,
} = require('../controllers/templeController');
const { protect, authorize } = require('../middleware/auth');

router.route('/').get(getTemples).post(protect, authorize('ORGANIZER', 'ADMIN'), createTemple);
router
  .route('/:id')
  .get(getTempleById)
  .put(protect, updateTemple)
  .delete(protect, deleteTemple);

module.exports = router;
