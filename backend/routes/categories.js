const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Question = require('../models/Question');
const { protect, adminOnly } = require('../middleware/auth');

// GET all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort('name');
    // Get question count per category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Question.countDocuments({ category: cat._id });
        return { ...cat.toObject(), totalQuestions: count };
      })
    );
    res.json({ success: true, categories: categoriesWithCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create category (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, category });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
