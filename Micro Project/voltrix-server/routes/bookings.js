const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking'); // Import the model
const Turf = require('../models/Turf'); // Needed to validate turfId

// GET bookings (can add filters later e.g., ?date=YYYY-MM-DD&turfId=...)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.date) filter.date = req.query.date;
        if (req.query.turfId) filter.turfId = req.query.turfId;

        const bookings = await Booking.find(filter).sort({ createdAt: -1 }); // Find based on filters, newest first
        res.json(bookings);
    } catch (err) {
        console.error("Error fetching bookings:", err);
        res.status(500).json({ message: 'Error fetching bookings' });
    }
});

// POST a new booking
router.post('/', async (req, res) => {
    console.log("Received booking data:", req.body); // Log received data
    try {
        // Basic validation (add more checks as needed)
        if (!req.body.turfId || !req.body.date || !req.body.time || !req.body.customerName || !req.body.customerPhone) {
             return res.status(400).json({ message: 'Missing required booking fields' });
        }
        // Check if turf exists (optional but good)
        const turfExists = await Turf.findById(req.body.turfId);
        if (!turfExists) {
            return res.status(404).json({ message: 'Selected Turf not found'});
        }

        const newBooking = new Booking({
            turfId: req.body.turfId,
            turfName: req.body.turfName, // Make sure frontend sends this
            customerName: req.body.customerName,
            customerPhone: req.body.customerPhone,
            date: req.body.date,
            time: req.body.time,
            price: req.body.price,
            offerCode: req.body.offerCode,
            bookingStatus: req.body.bookingStatus || 'Confirmed', // Set defaults if needed
            paymentStatus: req.body.paymentStatus || 'Paid'
        });

        const savedBooking = await newBooking.save();
        console.log("Booking saved:", savedBooking);
        res.status(201).json(savedBooking); // Send back the saved booking (includes ID)

    } catch (err) {
        console.error("Error creating booking:", err);
        res.status(500).json({ message: 'Error creating booking' });
    }
});

module.exports = router;