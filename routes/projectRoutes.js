const express = require('express');
const router = express.Router();
const Project = require('../models/Project'); // Model Schema import

// 1. GET ALL PROJECTS (Database-la irundhu eduka)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. CREATE A PROJECT (Database-la pudhusah save panna)
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  try {
    const newProject = new Project({ title, description });
    await newProject.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 3. DELETE A PROJECT (ID vechu delete panna)
router.delete('/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;