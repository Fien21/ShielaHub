// backend/models/Movie.js
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    status: { type: String, enum: ['watchlist', 'watched'], default: 'watchlist' },
    // Potentially add more fields like tmdbId, poster_path, genre, release_date
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Movie', movieSchema);