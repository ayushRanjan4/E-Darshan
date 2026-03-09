const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Temple = require('../models/Temple');

dotenv.config();

const temples = [
  {
    name: 'Golden Temple',
    city: 'Amritsar',
    deity: 'Guru Ram Das',
    openingHours: '04:00',
    closingHours: '22:00',
  },
  {
    name: 'Kashi Vishwanath',
    city: 'Varanasi',
    deity: 'Shiva',
    openingHours: '05:00',
    closingHours: '21:00',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Temple.deleteMany();
    await Temple.insertMany(temples);
    console.log('Temples seeded');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();