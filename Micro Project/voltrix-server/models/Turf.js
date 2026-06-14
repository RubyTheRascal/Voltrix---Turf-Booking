const mongoose = require('mongoose');

const operatingHoursSchema = new mongoose.Schema({
    isOpen: { type: Boolean, default: true },
    open: { type: String, default: '06:00' }, // Store as HH:MM string
    close: { type: String, default: '23:00' } // Store as HH:MM string
}, { _id: false }); // Don't create separate IDs for each day's hours

const pricingRuleSchema = new mongoose.Schema({
    days: [{ type: String }], // e.g., ['Sat', 'Sun']
    startTime: String, // e.g., '18:00'
    endTime: String,   // e.g., '22:00'
    rate: Number
}, { _id: false });

const turfSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: String,
    type: String,
    description: String,
    amenities: [String],
    photos: [String], // Store filenames or URLs
    slotDuration: { type: Number, default: 60 },
    standardRate: Number,
    basePrice: Number, // Keep basePrice if used, or rely on standardRate
    peakPricingRule: pricingRuleSchema, // Embed the peak rule
    operatingHours: { // Embed the weekly hours
        type: Map,
        of: operatingHoursSchema,
        default: {} // Start with empty, let defaults fill in if needed
    },
    blockedDates: [String], // Store dates as "YYYY-MM-DD"
    status: { type: String, default: 'Active' } // Active / Inactive
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model('Turf', turfSchema);