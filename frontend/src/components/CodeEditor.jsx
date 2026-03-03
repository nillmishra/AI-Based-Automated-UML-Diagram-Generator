// CodeEditor.jsx - TODO: Implement functionality
import React, { useState } from 'react';
import { Edit3, Eye, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const CodeEditor = ({ code, onChange }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Code copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <div className="code-editor">
      <div className="code-editor-header">
        <div className="code-tabs">
          <button
            className={`code-tab ${!showEditor ? 'active' : ''}`}
            onClick={() => setShowEditor(false)}
          >
            <Eye size={14} />
            View Code
          </button>
          <button
            className={`code-tab ${showEditor ? 'active' : ''}`}
            onClick={() => setShowEditor(true)}
          >
            <Edit3 size={14} />
            Edit Code
          </button>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>

      {showEditor ? (
        <textarea
          className="code-textarea"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
        />
      ) : (
        <pre className="code-display">
          <code>{code}</code>
        </pre>
      )}

      <style>{`
        .code-editor {
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--bg-card);
        }
        .code-editor-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 12px;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
        }
        .code-tabs { display: flex; gap: 4px; }
        .code-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          background: transparent;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }
        .code-tab:hover { color: var(--text-primary); }
        .code-tab.active { color: var(--primary); background: rgba(99,102,241,0.1); }
        .code-textarea {
          width: 100%;
          min-height: 200px;
          padding: 16px;
          background: #0d1117;
          border: none;
          color: #c9d1d9;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          line-height: 1.6;
          resize: vertical;
        }
        .code-textarea:focus { outline: none; }
        .code-display {
          padding: 16px;
          background: #0d1117;
          margin: 0;
          overflow-x: auto;
          max-height: 300px;
        }
        .code-display code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          line-height: 1.6;
          color: #c9d1d9;
          white-space: pre;
        }
      `}</style>
    </div>
  );
};

export default CodeEditor;