const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const { protect } = require('../middleware/auth');

// GET user's results history
router.get('/my', protect, async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .populate('category', 'name icon color')
      .sort('-completedAt')
      .limit(20);
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single result by id
router.get('/:id', protect, async (req, res) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate('category', 'name icon color')
      .populate('questions.question', 'question options correctAnswer explanation difficulty');

    if (!result) return res.status(404).json({ success: false, message: 'Result not found' });
    if (result.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET stats summary for user
router.get('/stats/summary', protect, async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id });
    const total = results.length;
    const avgScore = total > 0 ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / total) : 0;
    const best = total > 0 ? Math.max(...results.map(r => r.percentage)) : 0;
    const categoryBreakdown = {};
    results.forEach(r => {
      const catId = r.category.toString();
      if (!categoryBreakdown[catId]) categoryBreakdown[catId] = { count: 0, total: 0 };
      categoryBreakdown[catId].count++;
      categoryBreakdown[catId].total += r.percentage;
    });
    res.json({ success: true, stats: { total, avgScore, best, categoryBreakdown } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
