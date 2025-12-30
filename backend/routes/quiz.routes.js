const express = require('express');
const { generateQuiz, analyzeQuizResults } = require('../controllers/quiz.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Generate quiz questions
router.post('/generate', authMiddleware, generateQuiz);

// Analyze quiz results
router.post('/analyze', authMiddleware, analyzeQuizResults);

module.exports = router;