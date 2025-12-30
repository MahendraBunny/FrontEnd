const express = require('express');
const router = express.Router();
const { chatWithBot, getChatSuggestions } = require('../controllers/chat.controller');

// POST /api/chat/message - Send message to AI chatbot
router.post('/message', chatWithBot);

// GET /api/chat/suggestions - Get quick reply suggestions
router.get('/suggestions', getChatSuggestions);

module.exports = router;