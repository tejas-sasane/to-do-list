const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const authRoute = require('./routes/auth');
const taskRoute = require('./routes/tasks');
const feedbackRoute = require('./routes/feedback');

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to read JSON data
app.use('/api/auth', authRoute);
app.use('/api/tasks', taskRoute);
app.use('/api/feedback', feedbackRoute);

// Connect to Local MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Local MongoDB Connected"))
  .catch(err => console.error("❌ Connection Error:", err));

// Basic Route for Testing
app.get('/', (req, res) => {
  res.send("To-Do API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));