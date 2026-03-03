// projects.js - TODO: Implement functionality
const express = require('express');
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const Diagram = require('../models/Diagram');

const router = express.Router();

// GET /api/projects
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ user: req.userId })
      .sort({ updatedAt: -1 });

    // Get diagram counts for each project
    const projectsWithCounts = await Promise.all(
      projects.map(async (project) => {
        const count = await Diagram.countDocuments({ project: project._id });
        return { ...project.toObject(), diagramCount: count };
      })
    );

    res.json({ projects: projectsWithCounts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// POST /api/projects
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, color } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const project = new Project({
      user: req.userId,
      name,
      description,
      color: color || '#6366f1'
    });

    await project.save();
    res.status(201).json({ project });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// PUT /api/projects/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, description, color } = req.body;

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { name, description, color },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// DELETE /api/projects/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Remove project reference from diagrams (don't delete them)
    await Diagram.updateMany(
      { project: req.params.id },
      { $set: { project: null } }
    );

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

module.exports = router;