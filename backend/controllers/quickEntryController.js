// backend/controllers/quickEntryController.js
const axios = require('axios');
const Movie = require('../models/Movie');
const Task = require('../models/Task');
// const User = require('../models/User'); // Assume User model exists for userId

const NLP_SERVICE_URL = process.env.NLP_SERVICE_URL || 'http://localhost:5001/parse';
const TMDB_API_KEY = process.env.TMDB_API_KEY || 'YOUR_TMDB_API_KEY'; // For fetching movie details

exports.processQuickEntry = async (req, res) => {
    const { text } = req.body;
    // In a real app, userId would come from authenticated request
    const userId = req.user ? req.user.id : '60d0fe4f5311236168a109ca'; // Placeholder userId

    if (!text) {
        return res.status(400).json({ message: 'Input text is required.' });
    }

    try {
        // 1. Send text to NLP microservice
        const nlpResponse = await axios.post(NLP_SERVICE_URL, { text });
        const { intent, entities } = nlpResponse.data;

        let responseMessage = 'Command processed successfully.';
        let createdItem = null;

        // 2. Act based on intent
        switch (intent) {
            case 'add_movie':
                const movieTitle = entities.title;
                if (!movieTitle) {
                    return res.status(400).json({ message: 'Movie title not recognized.' });
                }

                // Optional: Fetch movie details from TMDB
                // const tmdbResponse = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(movieTitle)}`);
                // const firstMovie = tmdbResponse.data.results[0];
                // if (!firstMovie) { /* handle no movie found */ }

                createdItem = new Movie({
                    userId,
                    title: movieTitle, // Use movieTitle from NLP
                    status: 'watchlist',
                    // Add other TMDB details if fetched
                });
                await createdItem.save();
                responseMessage = `Added "${createdItem.title}" to your watchlist!`;
                break;

            case 'add_task':
                const taskDescription = entities.description;
                const dueDate = entities.due_date ? new Date(entities.due_date) : null;

                if (!taskDescription) {
                    return res.status(400).json({ message: 'Task description not recognized.' });
                }

                createdItem = new Task({
                    userId,
                    description: taskDescription,
                    dueDate: dueDate,
                    isComplete: false,
                    priority: 'medium', // Default, could be inferred by NLP
                });
                await createdItem.save();
                responseMessage = `Task "${createdItem.description}" created!`;
                if (dueDate) responseMessage += ` Due by ${createdItem.dueDate.toLocaleDateString()} ${createdItem.dueDate.toLocaleTimeString()}`;
                break;

            case 'unknown':
                return res.status(400).json({ message: "Sorry, I didn't understand that command. Please try rephrasing." });

            default:
                return res.status(500).json({ message: 'Unhandled intent.' });
        }

        res.status(200).json({ message: responseMessage, item: createdItem, intent, entities });

    } catch (error) {
        console.error('Error processing quick entry:', error.message);
        // Log full error for debugging
        if (error.response) {
            console.error('NLP Service Error Response:', error.response.data);
        }
        res.status(500).json({ message: 'Failed to process command.', error: error.message });
    }
};