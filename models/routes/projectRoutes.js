const express = require('express');
const router = express.Router();

// Get all projects
router.get('/', (req, res) => {
  res.json({ message: 'Project route working successfully!' });
});

module.exports = router;