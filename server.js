require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:8083'], credentials: true }));
app.use(express.json());

// Routes
app.use('/api', authRoutes);
app.use('/api/crypto', require('./routes/crypto'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/coinbase')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB error:', err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
