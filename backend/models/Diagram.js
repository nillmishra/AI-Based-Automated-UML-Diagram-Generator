// Diagram.js - TODO: Implement functionality
const mongoose = require('mongoose');

const diagramSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    default: null
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    default: '',
    maxlength: 2000
  },
  type: {
    type: String,
    required: true,
    enum: [
      'class',
      'sequence',
      'usecase',
      'activity',
      'state',
      'er',
      'flowchart',
      'component',
      'deployment',
      'object',
      'gantt',
      'pie',
      'git',
      'mindmap'
    ]
  },
  inputText: {
    type: String,
    required: true,
    maxlength: 10000
  },
  mermaidCode: {
    type: String,
    required: true,
    maxlength: 50000
  },
  aiModel: {
    type: String,
    default: 'gpt-3.5-turbo'
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }],
  versions: [{
    mermaidCode: String,
    inputText: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  metadata: {
    tokensUsed: Number,
    generationTime: Number,
    editCount: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Index for efficient querying
diagramSchema.index({ user: 1, createdAt: -1 });
diagramSchema.index({ type: 1 });
diagramSchema.index({ tags: 1 });
diagramSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Diagram', diagramSchema);