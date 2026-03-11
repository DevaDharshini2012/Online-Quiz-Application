const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const mongoose = require('mongoose');
const { protect, adminOnly } = require('../middleware/auth');

// GET questions for a quiz by category
router.get('/start/:categoryId', protect, async (req, res) => {
  try {
    const { difficulty, limit = 10 } = req.query;

    // Build filter using Mongoose find (handles ObjectId automatically)
    const filter = { category: req.params.categoryId };
    if (difficulty && difficulty !== 'all') filter.difficulty = difficulty;

    // First try with difficulty filter
    let questions = await Question.find(filter)
      .select('-correctAnswer -explanation')
      .lean();

    // If no results with difficulty filter, try without it
    if (questions.length === 0 && difficulty && difficulty !== 'all') {
      questions = await Question.find({ category: req.params.categoryId })
        .select('-correctAnswer -explanation')
        .lean();
    }

    // Shuffle and limit
    questions = questions.sort(() => Math.random() - 0.5).slice(0, parseInt(limit));

    if (questions.length === 0) {
      return res.status(404).json({ success: false, message: 'No questions found for this category' });
    }

    res.json({ success: true, questions, total: questions.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST submit quiz answers
router.post('/submit', protect, async (req, res) => {
  try {
    const { categoryId, answers, timeTaken, difficulty } = req.body;
    // answers: [{ questionId, selectedAnswer }]

    if (!answers || !categoryId) {
      return res.status(400).json({ success: false, message: 'answers and categoryId required' });
    }

    const Result = require('../models/Result');
    const User = require('../models/User');

    let correctCount = 0;
    const questionResults = [];

    for (const ans of answers) {
      const question = await Question.findById(ans.questionId);
      if (!question) continue;
      const isCorrect = question.correctAnswer === ans.selectedAnswer;
      if (isCorrect) correctCount++;
      questionResults.push({
        question: question._id,
        selectedAnswer: ans.selectedAnswer,
        isCorrect,
        timeTaken: ans.timeTaken || 0
      });
    }

    const total = questionResults.length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score = correctCount * 10;

    const result = await Result.create({
      user: req.user._id,
      category: categoryId,
      questions: questionResults,
      score,
      totalQuestions: total,
      correctAnswers: correctCount,
      percentage,
      timeTaken: timeTaken || 0,
      difficulty: difficulty || 'medium'
    });

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { totalQuizzesTaken: 1, totalScore: score }
    });

    // Populate for response
    const populated = await Result.findById(result._id)
      .populate('category', 'name icon')
      .populate('questions.question', 'question options correctAnswer explanation');

    res.json({ success: true, result: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin: Add question
router.post('/question', protect, adminOnly, async (req, res) => {
  try {
    const question = await Question.create(req.body);
    res.status(201).json({ success: true, question });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const User = require('../models/User');
    const users = await User.find({ totalQuizzesTaken: { $gt: 0 } })
      .select('username totalScore totalQuizzesTaken avatar')
      .sort('-totalScore')
      .limit(10);
    res.json({ success: true, leaderboard: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
