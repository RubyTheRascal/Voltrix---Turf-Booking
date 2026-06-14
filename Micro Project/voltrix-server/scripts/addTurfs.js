const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Turf = require('../models/Turf');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';
const INPUT_FILE = path.join(__dirname, 'turfsToAdd.json');

async function main() {
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`Input file not found: ${INPUT_FILE}`);
    console.error('Please create the file with an array of turf objects. A template file has been created.');
    createTemplate();
    process.exit(1);
  }

  const raw = fs.readFileSync(INPUT_FILE, 'utf8');
  let turfs;
  try {
    turfs = JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse JSON in', INPUT_FILE, err.message);
    process.exit(1);
  }

  if (!Array.isArray(turfs) || turfs.length === 0) {
    console.error('No turf objects found in', INPUT_FILE);
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const inserted = [];
  const skipped = [];

  for (const t of turfs) {
    if (!t.name) {
      console.warn('Skipping object without name', t);
      skipped.push({ reason: 'no-name', item: t });
      continue;
    }

    // look for existing by exact name (case-insensitive)
    const exists = await Turf.findOne({ name: { $regex: `^${escapeRegex(t.name)}$`, $options: 'i' } });
    if (exists) {
      console.log(`Skipping existing turf: "${t.name}" (id: ${exists._id})`);
      skipped.push({ reason: 'exists', name: t.name, id: exists._id });
      continue;
    }

    const doc = new Turf(Object.assign({}, t));
    const saved = await doc.save();
    console.log(`Inserted turf: "${saved.name}" (id: ${saved._id})`);
    inserted.push(saved);
  }

  console.log('Done. Inserted:', inserted.length, 'Skipped:', skipped.length);
  await mongoose.disconnect();
  process.exit(0);
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function createTemplate() {
  const template = [
    {
      "name": "Your First Turf Name",
      "location": "Address, City",
      "type": "Football, Tennis",
      "description": "Short description",
      "amenities": ["Parking","Lights"],
      "photos": ["/images/your-photo.jpg"],
      "slotDuration": 60,
      "standardRate": 500,
      "basePrice": 500,
      "peakPricingRule": { "days": ["Sat"], "startTime": "18:00", "endTime": "21:00", "rate": 700 },
      "operatingHours": {},
      "blockedDates": [],
      "status": "Active"
    },
    {
      "name": "Your Second Turf Name",
      "location": "Address, City",
      "type": "Cricket",
      "description": "Short description",
      "amenities": ["Parking"],
      "photos": [],
      "slotDuration": 60,
      "standardRate": 400,
      "basePrice": 400,
      "peakPricingRule": { "days": ["Sun"], "startTime": "17:00", "endTime": "20:00", "rate": 600 },
      "operatingHours": {},
      "blockedDates": [],
      "status": "Active"
    }
  ];
  fs.writeFileSync(INPUT_FILE, JSON.stringify(template, null, 2), 'utf8');
  console.log('Template created at', INPUT_FILE);
}

main().catch(err => {
  console.error('Fatal error', err);
  process.exit(1);
});
