const fs = require('fs');
const path = require('path');

// Reset and initialize turf data
const turfs = [
    { 
        id: 1, 
        name: 'Central Arena - 5s Football', 
        type: '5-a-side Football', 
        status: 'Active', 
        location: 'Alappuzha', 
        description: 'FIFA-approved grass.', 
        amenities: ['Floodlights', 'Parking'], 
        slotDuration: 60, 
        basePrice: 1200, 
        schedule: {}, 
        pricingRules: [{ days: ['Sat', 'Sun'], time: {start: '00:00', end: '23:59'}, price: 1600 }], 
        photos: [], 
        blockedDates: [] 
    },
    { 
        id: 2, 
        name: 'North End Cricket Nets', 
        type: 'Box Cricket', 
        status: 'Active', 
        location: 'Ernakulam', 
        description: 'Professional grade nets.', 
        amenities: ['Parking', 'Drinking Water'], 
        slotDuration: 60, 
        basePrice: 1000, 
        schedule: {}, 
        pricingRules: [], 
        photos: [], 
        blockedDates: [] 
    }
];

// Create a script that will update the localStorage
const browserScript = `
    localStorage.clear();
    localStorage.setItem('turfs', '${JSON.stringify(turfs)}');
    console.log('Data reset successful!');
`;

// Create reset-browser.js in the scripts folder
const resetBrowserPath = path.join(__dirname, 'reset-browser.js');
fs.writeFileSync(resetBrowserPath, browserScript);
console.log('Reset script created successfully!');
console.log('Please add the following script tag to your HTML files:');
console.log('<script src="../scripts/reset-browser.js"></script>');