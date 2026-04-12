const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json()); // Allows the server to understand JSON data
app.use(cors());         // Allows your React frontend to talk to this backend

// 1. Connection to MongoDB
// This creates a database named 'portfolio' automatically if it doesn't exist
mongoose.connect('mongodb://127.0.0.1:27017/portfolio')
    .then(() => console.log("✅ Successfully connected to MongoDB"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// 2. Use the Routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/student', studentRoutes);

// 3. Start the Server
// We use Port 5000 because React will use 3000
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Backend Server is running on port ${PORT}`);
});