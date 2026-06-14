const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Turf = require('../models/Turf');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';
const OUT_FILE = path.join(__dirname, 'turfs-export.json');

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const docs = await Turf.find().lean();
  fs.writeFileSync(OUT_FILE, JSON.stringify(docs, null, 2), 'utf8');
  console.log(`Wrote ${docs.length} documents to ${OUT_FILE}`);
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Export failed', err);
  process.exit(1);
});
