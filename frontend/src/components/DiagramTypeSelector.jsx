// DiagramTypeSelector.jsx - TODO: Implement functionality
import React from 'react';
import { diagramTypes } from '../utils/diagramTemplates';

const DiagramTypeSelector = ({ selected, onSelect }) => {
  return (
    <div className="type-selector">
      <h3 className="type-selector-title">Choose Diagram Type</h3>
      <div className="type-grid">
        {diagramTypes.map((type) => (
          <button
            key={type.id}
            className={`type-card ${selected === type.id ? 'selected' : ''}`}
            onClick={() => onSelect(type.id)}
            style={{
              '--type-color': type.color,
            }}
          >
            <span className="type-icon">{type.icon}</span>
            <span className="type-name">{type.name}</span>
            <span className="type-desc">{type.description}</span>
          </button>
        ))}
      </div>

      <style>{`
        .type-selector-title {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
          color: var(--text-primary);
        }
        .type-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 12px;
        }
        .type-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          padding: 16px;
          background: var(--bg-primary);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }
        .type-card:hover {
          border-color: var(--type-color);
          transform: translateY(-2px);
        }
        .type-card.selected {
          border-color: var(--type-color);
          background: color-mix(in srgb, var(--type-color) 8%, var(--bg-primary));
          box-shadow: 0 0 15px color-mix(in srgb, var(--type-color) 20%, transparent);
        }
        .type-icon { font-size: 24px; }
        .type-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .type-desc {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.4;
        }
        @media (max-width: 768px) {
          .type-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 8px;
          }
          .type-card { padding: 12px; }
        }
      `}</style>
    </div>
  );
};

export default DiagramTypeSelector;