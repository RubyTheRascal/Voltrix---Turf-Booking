const mongoose = require('mongoose');
const Turf = require('../models/Turf');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for seeding');

  const existing = await Turf.find();
  if (existing && existing.length > 0) {
    console.log(`Database already has ${existing.length} turf(s). Aborting seed.`);
    process.exit(0);
  }

  const sample = [
    {
      name: 'Greenfield Sports Arena',
      location: 'Sector 7, City',
      type: 'Football, Tennis',
      description: 'Well maintained grass and synthetic turfs.',
      amenities: ['Parking', 'Shower', 'Lights'],
      photos: ['/images/Turf life 🎾.jpeg'],
      slotDuration: 60,
      standardRate: 500,
      basePrice: 500,
      peakPricingRule: { days: ['Sat','Sun'], startTime: '18:00', endTime: '22:00', rate: 700 },
      operatingHours: {},
      blockedDates: [],
      status: 'Active'
    },
    {
      name: 'Downtown Turf Center',
      location: 'Main Road, City',
      type: 'Cricket, Football',
      description: 'Indoor turf with floodlights and seating.',
      amenities: ['Cafeteria','Parking'],
      photos: [],
      slotDuration: 60,
      standardRate: 400,
      basePrice: 400,
      peakPricingRule: { days: ['Sat'], startTime: '17:00', endTime: '21:00', rate: 600 },
      operatingHours: {},
      blockedDates: [],
      status: 'Active'
    }
  ];

  const inserted = await Turf.insertMany(sample);
  console.log(`Inserted ${inserted.length} turfs.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding error', err);
  process.exit(1);
});
