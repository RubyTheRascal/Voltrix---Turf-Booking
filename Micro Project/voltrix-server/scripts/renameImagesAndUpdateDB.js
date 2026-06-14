const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Turf = require('../models/Turf');
const IMAGES_DIR = path.join(__dirname, '..', '..', 'images');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';

function safeName(filename) {
  // Remove emoji/non-ascii, replace spaces with dashes, remove parentheses and commas
  // Keep extension
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  // Remove non-ASCII characters
  let s = base.replace(/[^\x00-\x7F]/g, '');
  // Replace spaces and slashes with '-'
  s = s.replace(/[\s\/]+/g, '-');
  // Remove parentheses and commas
  s = s.replace(/[(),]/g, '');
  // Collapse multiple dashes
  s = s.replace(/-+/g, '-');
  // Trim dashes
  s = s.replace(/^[-]+|[-]+$/g, '');
  s = s.toLowerCase();
  return s + ext.toLowerCase();
}

async function main() {
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error('Images directory not found:', IMAGES_DIR);
    process.exit(1);
  }

  const files = fs.readdirSync(IMAGES_DIR);
  const renamed = [];

  for (const f of files) {
    const oldPath = path.join(IMAGES_DIR, f);
    const newF = safeName(f);
    if (newF === f) continue; // already safe
    const newPath = path.join(IMAGES_DIR, newF);
    // If destination exists, append a numeric suffix
    let finalPath = newPath;
    let i = 1;
    while (fs.existsSync(finalPath)) {
      const nameOnly = path.basename(newF, path.extname(newF));
      const ext = path.extname(newF);
      finalPath = path.join(IMAGES_DIR, `${nameOnly}-${i}${ext}`);
      i++;
    }
    fs.renameSync(oldPath, finalPath);
    const finalName = path.basename(finalPath);
    console.log(`Renamed: ${f} -> ${finalName}`);
    renamed.push({ from: `/images/${f}`, to: `/images/${finalName}` });
  }

  if (renamed.length === 0) {
    console.log('No image filenames needed renaming.');
    process.exit(0);
  }

  // Update DB entries
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for updating photo paths.');

  for (const r of renamed) {
    const { from, to } = r;
    // Update all Turfs where photos array contains 'from'
    const res = await Turf.updateMany(
      { photos: from },
      { $set: { 'photos.$': to } }
    );
    // Fallback: if photos array contains many entries, do a map
    if (res.matchedCount === 0) {
      // replace any occurrences in arrays
      const docs = await Turf.find({ photos: { $in: [from] } });
      for (const d of docs) {
        d.photos = d.photos.map(p => (p === from ? to : p));
        await d.save();
        console.log(`Updated photos for turf ${d.name}`);
      }
    } else {
      console.log(`Updated ${res.modifiedCount} documents replacing ${from} with ${to}`);
    }
  }

  await mongoose.disconnect();
  console.log('Image rename and DB update complete.');
}

main().catch(err => {
  console.error('Failed:', err);
  process.exit(1);
});
