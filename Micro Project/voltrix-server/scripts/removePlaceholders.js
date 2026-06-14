const mongoose = require('mongoose');
require('dotenv').config();
const Turf = require('../models/Turf');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const namesToRemove = [
    'Your First Turf Name',
    'Your Second Turf Name'
  ];

  for (const name of namesToRemove) {
    const res = await Turf.deleteMany({ name: { $regex: `^${name}$`, $options: 'i' } });
    console.log(`Removed ${res.deletedCount} documents matching "${name}"`);
  }

  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Failed to remove placeholders', err);
  process.exit(1);
});
