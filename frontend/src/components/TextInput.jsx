// TextInput.jsx - TODO: Implement functionality
import React from 'react';
import { Sparkles, Code, Lightbulb } from 'lucide-react';
import { getTypeById, sampleInputs } from '../utils/diagramTemplates';

const TextInput = ({ value, onChange, diagramType, onGenerate, loading, mode, onModeChange }) => {
  const typeInfo = getTypeById(diagramType);

  const loadSample = () => {
    const sample = sampleInputs[diagramType] || typeInfo?.placeholder || '';
    onChange(sample.includes('Example:') ? sample : sample);
  };

  return (
    <div className="text-input-container">
      <div className="text-input-header">
        <div className="input-tabs">
          <button
            className={`input-tab ${mode === 'text' ? 'active' : ''}`}
            onClick={() => onModeChange('text')}
          >
            <Lightbulb size={16} />
            Natural Language
          </button>
          <button
            className={`input-tab ${mode === 'code' ? 'active' : ''}`}
            onClick={() => onModeChange('code')}
          >
            <Code size={16} />
            From Code
          </button>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={loadSample}>
          Load Example
        </button>
      </div>

      <textarea
        className="text-input-area"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          mode === 'code'
            ? 'Paste your code here (JavaScript, Python, Java, etc.) and we\'ll generate a class diagram from it...'
            : typeInfo?.placeholder || 'Describe the system or process you want to visualize...'
        }
        spellCheck={false}
      />

      <div className="text-input-footer">
        <span className="char-count">
          {value.length} / 10,000 characters
        </span>
        <button
          className="btn btn-primary"
          onClick={onGenerate}
          disabled={!value.trim() || loading}
        >
          {loading ? (
            <>
              <div className="spinner" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Diagram
            </>
          )}
        </button>
      </div>

      <style>{`
        .text-input-container {
          display: flex;
          flex-direction: column;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--bg-card);
        }
        .text-input-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
        }
        .input-tabs { display: flex; gap: 4px; }
        .input-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: transparent;
          border: none;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }
        .input-tab:hover { color: var(--text-primary); background: var(--bg-tertiary); }
        .input-tab.active {
          color: var(--primary);
          background: rgba(99,102,241,0.1);
        }
        .text-input-area {
          flex: 1;
          min-height: 200px;
          padding: 16px;
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          line-height: 1.6;
          resize: vertical;
        }
        .text-input-area:focus { outline: none; }
        .text-input-area::placeholder { color: var(--text-muted); }
        .text-input-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-top: 1px solid var(--border);
          background: var(--bg-secondary);
        }
        .char-count {
          font-size: 12px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default TextInput;