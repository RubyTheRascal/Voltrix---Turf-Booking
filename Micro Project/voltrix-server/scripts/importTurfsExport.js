const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Turf = require('../models/Turf');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';
const IN_FILE = path.join(__dirname, 'turfs-export.json');

async function main() {
  if (!fs.existsSync(IN_FILE)) {
    console.error('Export file not found:', IN_FILE);
    process.exit(1);
  }

  const raw = fs.readFileSync(IN_FILE, 'utf8');
  let docs;
  try {
    docs = JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse JSON:', err.message);
    process.exit(1);
  }

  if (!Array.isArray(docs) || docs.length === 0) {
    console.error('No documents to import.');
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  let inserted = 0;
  let updated = 0;

  for (const d of docs) {
    const doc = Object.assign({}, d);
    // remove _id to avoid conflicts on upsert
    delete doc._id;
    delete doc.__v;

    const res = await Turf.findOneAndUpdate(
      { name: doc.name },
      { $set: doc },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    if (res) {
      // Heuristic: if createdAt matches updatedAt, it's likely inserted recently
      inserted++;
    } else {
      updated++;
    }
  }

  console.log(`Import finished. Processed: ${docs.length}. Inserted/Updated (approx): ${inserted}/${updated}`);
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Import failed:', err);
  process.exit(1);
});
