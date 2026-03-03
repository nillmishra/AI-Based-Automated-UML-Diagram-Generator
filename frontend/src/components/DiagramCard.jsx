// DiagramCard.jsx - TODO: Implement functionality
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Trash2, ExternalLink } from 'lucide-react';
import { getTypeById } from '../utils/diagramTemplates';

const DiagramCard = ({ diagram, onDelete }) => {
  const navigate = useNavigate();
  const typeInfo = getTypeById(diagram.type);

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="diagram-card">
      <div className="diagram-card-top">
        <div className="diagram-type-badge" style={{ background: typeInfo?.color + '20', color: typeInfo?.color }}>
          <span>{typeInfo?.icon}</span>
          <span>{typeInfo?.name || diagram.type}</span>
        </div>
        <div className="diagram-card-actions">
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => navigate(`/editor/${diagram._id}`)}
            title="Open"
          >
            <ExternalLink size={14} />
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => onDelete(diagram._id)}
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <h3
        className="diagram-title"
        onClick={() => navigate(`/editor/${diagram._id}`)}
      >
        {diagram.title}
      </h3>

      <p className="diagram-input-preview">
        {diagram.inputText?.substring(0, 120)}...
      </p>

      <div className="diagram-card-footer">
        <span className="diagram-time">
          <Clock size={12} />
          {timeAgo(diagram.createdAt)}
        </span>
        {diagram.project && (
          <span
            className="diagram-project-tag"
            style={{ borderColor: diagram.project.color }}
          >
            {diagram.project.name}
          </span>
        )}
      </div>

      <style>{`
        .diagram-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px;
          transition: all 0.2s;
        }
        .diagram-card:hover {
          border-color: var(--border-light);
          box-shadow: var(--shadow);
        }
        .diagram-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .diagram-type-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        .diagram-card-actions { display: flex; gap: 2px; }
        .diagram-title {
          font-size: 15px;
          font-weight: 600;
          margin-bottom: 6px;
          cursor: pointer;
          transition: color 0.2s;
        }
        .diagram-title:hover { color: var(--primary); }
        .diagram-input-preview {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .diagram-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .diagram-time {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .diagram-project-tag {
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 10px;
          border: 1px solid;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default DiagramCard;