const express = require('express');
const router = express.Router();
const Hierarchy = require('../models/Hierarchy');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const hierarchies = await Hierarchy.find({}).lean();
    res.json(hierarchies);
  } catch (error) {
    console.error('Hierarchy fetch error:', error.message);
    res.status(500).json({ message: 'Error fetching hierarchy' });
  }
});

module.exports = router;
