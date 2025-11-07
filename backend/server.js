// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Required for frontend to talk to backend on different ports
const quickEntryRoutes = require('./routes/quickEntryRoutes');

dotenv.config(); // Load environment variables from .env

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors({
    origin: 'http://localhost:3000', // Allow frontend to connect
    credentials: true,
}));
app.use(express.json()); // Body parser for JSON requests

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected to Shiela\'s Hub Database'))
.catch(err => console.error(err));

// --- Routes ---
app.get('/', (req, res) => {
    res.send("Shiela's Hub Backend API is running!");
});
app.use('/api/quick-entry', quickEntryRoutes); // Quick Entry API

// --- Start Server ---
app.listen(PORT, () => console.log(`Shiela's Hub Backend running on port ${PORT}`));