const express = require('express');
const router = express.Router();
const {
  createDonation,
  getDonations,
  getDonationById,
  updateDonation,
  deleteDonation,
} = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

router.route('/').get(protect, getDonations).post(protect, createDonation);
router
  .route('/:id')
  .get(protect, getDonationById)
  .put(protect, authorize('ADMIN'), updateDonation)
  .delete(protect, authorize('ADMIN'), deleteDonation);

module.exports = router;