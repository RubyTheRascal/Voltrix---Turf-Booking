const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    // Use MongoDB's default _id instead of BK-
    turfId: { type: mongoose.Schema.Types.ObjectId, ref: 'Turf', required: true }, // Link to Turf
    turfName: String, // Denormalize for easy display
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    date: { type: String, required: true }, // Store as "YYYY-MM-DD"
    time: { type: String, required: true }, // Store as "HH:MM - HH:MM"
    price: Number,
    offerCode: String,
    bookingStatus: { type: String, default: 'Confirmed' }, // e.g., Confirmed, Cancelled
    paymentStatus: { type: String, default: 'Paid' }, // e.g., Paid, Unpaid, Refunded
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);