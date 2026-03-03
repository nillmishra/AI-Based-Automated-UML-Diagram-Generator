// ProjectCard.jsx - TODO: Implement functionality
import React from 'react';
import { Folder, MoreVertical, Trash2, Edit3 } from 'lucide-react';

const ProjectCard = ({ project, onClick, onDelete, onEdit }) => {
  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-card-header">
        <div
          className="project-icon"
          style={{ background: project.color || '#6366f1' }}
        >
          <Folder size={20} />
        </div>
        <div className="project-actions" onClick={(e) => e.stopPropagation()}>
          <button className="btn btn-ghost btn-sm" onClick={() => onEdit(project)}>
            <Edit3 size={14} />
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => onDelete(project._id)}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <h3 className="project-name">{project.name}</h3>
      {project.description && (
        <p className="project-desc">{project.description}</p>
      )}
      <div className="project-meta">
        <span>{project.diagramCount || 0} diagrams</span>
      </div>

      <style>{`
        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 20px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .project-card:hover {
          border-color: var(--border-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }
        .project-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }
        .project-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .project-actions { display: flex; gap: 2px; }
        .project-name {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .project-desc {
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .project-meta {
          font-size: 12px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default ProjectCard;