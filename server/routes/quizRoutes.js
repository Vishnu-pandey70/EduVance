const express = require('express');
const { generateQuiz, chatWithBot } = require('../controllers/quizController');

const router = express.Router();

// POST route to generate quiz
router.post('/generateQuiz', generateQuiz);

router.post("/chat", chatWithBot);

module.exports = router;
