// diagrams.js - TODO: Implement functionality
const express = require('express');
const auth = require('../middleware/auth');
const Diagram = require('../models/Diagram');
const User = require('../models/User');
const { generateDiagram, refineDiagram, analyzeCode } = require('../services/aiService');

const router = express.Router();

// POST /api/diagrams/generate - Generate a new diagram with AI
router.post('/generate', auth, async (req, res) => {
  try {
    const { inputText, diagramType, title, additionalContext, projectId } = req.body;

    if (!inputText || !diagramType) {
      return res.status(400).json({ error: 'Input text and diagram type are required' });
    }

    if (inputText.length > 10000) {
      return res.status(400).json({ error: 'Input text is too long (max 10000 chars)' });
    }

    // Generate diagram using AI
    const result = await generateDiagram(inputText, diagramType, additionalContext);

    // Save to database
    const diagram = new Diagram({
      user: req.userId,
      project: projectId || null,
      title: title || `${diagramType.charAt(0).toUpperCase() + diagramType.slice(1)} Diagram - ${new Date().toLocaleDateString()}`,
      type: diagramType,
      inputText,
      mermaidCode: result.mermaidCode,
      aiModel: result.model,
      versions: [{
        mermaidCode: result.mermaidCode,
        inputText,
        createdAt: new Date()
      }],
      metadata: {
        tokensUsed: result.tokensUsed,
        generationTime: result.generationTime,
        editCount: 0
      }
    });

    await diagram.save();

    // Update user's diagram count
    await User.findByIdAndUpdate(req.userId, { $inc: { diagramsGenerated: 1 } });

    res.status(201).json({
      diagram,
      generationStats: {
        tokensUsed: result.tokensUsed,
        generationTime: result.generationTime
      }
    });
  } catch (error) {
    console.error('Diagram generation error:', error);
    res.status(500).json({ error: error.message || 'Diagram generation failed' });
  }
});

// POST /api/diagrams/analyze-code - Generate diagram from code
router.post('/analyze-code', auth, async (req, res) => {
  try {
    const { code, language, title, projectId } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: 'Code and language are required' });
    }

    const result = await analyzeCode(code, language);

    const diagram = new Diagram({
      user: req.userId,
      project: projectId || null,
      title: title || `Code Analysis - ${language} - ${new Date().toLocaleDateString()}`,
      type: 'class',
      inputText: `[${language} code analysis]\n${code}`,
      mermaidCode: result.mermaidCode,
      aiModel: result.model,
      versions: [{
        mermaidCode: result.mermaidCode,
        inputText: code,
        createdAt: new Date()
      }],
      metadata: {
        tokensUsed: result.tokensUsed,
        generationTime: result.generationTime,
        editCount: 0
      }
    });

    await diagram.save();
    await User.findByIdAndUpdate(req.userId, { $inc: { diagramsGenerated: 1 } });

    res.status(201).json({ diagram });
  } catch (error) {
    console.error('Code analysis error:', error);
    res.status(500).json({ error: error.message || 'Code analysis failed' });
  }
});

// POST /api/diagrams/:id/refine - Refine existing diagram
router.post('/:id/refine', auth, async (req, res) => {
  try {
    const { refinementInstructions } = req.body;
    const diagram = await Diagram.findOne({ _id: req.params.id, user: req.userId });

    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }

    const result = await refineDiagram(
      diagram.mermaidCode,
      refinementInstructions,
      diagram.type
    );

    // Save current version to history
    diagram.versions.push({
      mermaidCode: diagram.mermaidCode,
      inputText: diagram.inputText,
      createdAt: new Date()
    });

    // Keep only last 20 versions
    if (diagram.versions.length > 20) {
      diagram.versions = diagram.versions.slice(-20);
    }

    diagram.mermaidCode = result.mermaidCode;
    diagram.inputText += `\n[Refinement]: ${refinementInstructions}`;
    diagram.metadata.editCount += 1;
    diagram.metadata.tokensUsed += result.tokensUsed;

    await diagram.save();

    res.json({ diagram });
  } catch (error) {
    console.error('Refinement error:', error);
    res.status(500).json({ error: error.message || 'Refinement failed' });
  }
});

// GET /api/diagrams - Get all diagrams for user
router.get('/', auth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      type,
      search,
      sortBy = 'createdAt',
      order = 'desc',
      projectId
    } = req.query;

    const query = { user: req.userId };

    if (type) query.type = type;
    if (projectId) query.project = projectId;
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [diagrams, total] = await Promise.all([
      Diagram.find(query)
        .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('project', 'name color')
        .select('-versions'),
      Diagram.countDocuments(query)
    ]);

    res.json({
      diagrams,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total
      }
    });
  } catch (error) {
    console.error('Fetch diagrams error:', error);
    res.status(500).json({ error: 'Failed to fetch diagrams' });
  }
});

// GET /api/diagrams/stats - Get user statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const [
      totalDiagrams,
      diagramsByType,
      recentDiagrams,
      totalTokens
    ] = await Promise.all([
      Diagram.countDocuments({ user: req.userId }),
      Diagram.aggregate([
        { $match: { user: req.userId } },
        { $group: { _id: '$type', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Diagram.find({ user: req.userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title type createdAt'),
      Diagram.aggregate([
        { $match: { user: req.userId } },
        { $group: { _id: null, total: { $sum: '$metadata.tokensUsed' } } }
      ])
    ]);

    res.json({
      totalDiagrams,
      diagramsByType,
      recentDiagrams,
      totalTokensUsed: totalTokens[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// GET /api/diagrams/:id - Get single diagram
router.get('/:id', auth, async (req, res) => {
  try {
    const diagram = await Diagram.findOne({
      _id: req.params.id,
      user: req.userId
    }).populate('project', 'name color');

    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }

    res.json({ diagram });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch diagram' });
  }
});

// PUT /api/diagrams/:id - Update diagram
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, mermaidCode, tags, isPublic, projectId } = req.body;

    const diagram = await Diagram.findOne({ _id: req.params.id, user: req.userId });
    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }

    // Save version if code changed
    if (mermaidCode && mermaidCode !== diagram.mermaidCode) {
      diagram.versions.push({
        mermaidCode: diagram.mermaidCode,
        inputText: diagram.inputText,
        createdAt: new Date()
      });
      if (diagram.versions.length > 20) {
        diagram.versions = diagram.versions.slice(-20);
      }
      diagram.mermaidCode = mermaidCode;
      diagram.metadata.editCount += 1;
    }

    if (title) diagram.title = title;
    if (description !== undefined) diagram.description = description;
    if (tags) diagram.tags = tags;
    if (isPublic !== undefined) diagram.isPublic = isPublic;
    if (projectId !== undefined) diagram.project = projectId || null;

    await diagram.save();
    res.json({ diagram });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update diagram' });
  }
});

// DELETE /api/diagrams/:id - Delete diagram
router.delete('/:id', auth, async (req, res) => {
  try {
    const diagram = await Diagram.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }

    res.json({ message: 'Diagram deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete diagram' });
  }
});

// POST /api/diagrams/:id/revert/:versionIndex - Revert to version
router.post('/:id/revert/:versionIndex', auth, async (req, res) => {
  try {
    const diagram = await Diagram.findOne({ _id: req.params.id, user: req.userId });
    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }

    const versionIndex = parseInt(req.params.versionIndex);
    if (versionIndex < 0 || versionIndex >= diagram.versions.length) {
      return res.status(400).json({ error: 'Invalid version index' });
    }

    const targetVersion = diagram.versions[versionIndex];

    // Save current as new version
    diagram.versions.push({
      mermaidCode: diagram.mermaidCode,
      inputText: diagram.inputText,
      createdAt: new Date()
    });

    diagram.mermaidCode = targetVersion.mermaidCode;
    diagram.metadata.editCount += 1;

    await diagram.save();
    res.json({ diagram });
  } catch (error) {
    res.status(500).json({ error: 'Failed to revert diagram' });
  }
});

module.exports = router;