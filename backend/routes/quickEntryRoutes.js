// backend/routes/quickEntryRoutes.js
const express = require('express');
const router = express.Router();
const quickEntryController = require('../controllers/quickEntryController');

// Placeholder for authentication middleware (e.g., authMiddleware)
// const authMiddleware = require('../middleware/authMiddleware'); 

router.post('/', /* authMiddleware, */ quickEntryController.processQuickEntry);

module.exports = router;