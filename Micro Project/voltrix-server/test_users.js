const express = require('express');
const userRoutes = require('./routes/users');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Test users server listening on http://127.0.0.1:${PORT}`);
});

// connect to same DB for completeness
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltrix';
mongoose.connect(MONGODB_URI).then(()=>console.log('Test server: Mongo connected')).catch(err=>console.error('Test server: Mongo err', err));
