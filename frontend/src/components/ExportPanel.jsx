// ExportPanel.jsx - TODO: Implement functionality
import React from 'react';
import { Download, FileImage, FileCode, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const ExportPanel = ({ mermaidCode, diagramType }) => {
  const exportSVG = () => {
    const svgEl = document.querySelector('.svg-container svg');
    if (!svgEl) { toast.error('No diagram to export'); return; }
    const data = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([data], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagram-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('SVG exported!');
  };

  const exportMermaid = () => {
    const blob = new Blob([mermaidCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagram-${Date.now()}.mmd`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Mermaid file exported!');
  };

  const exportMarkdown = () => {
    const md = `# ${diagramType?.charAt(0).toUpperCase() + diagramType?.slice(1)} Diagram\n\n\`\`\`mermaid\n${mermaidCode}\n\`\`\`\n`;
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagram-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Markdown exported!');
  };

  return (
    <div className="export-panel">
      <h4 className="export-title">
        <Download size={16} />
        Export Options
      </h4>
      <div className="export-buttons">
        <button className="export-btn" onClick={exportSVG}>
          <FileImage size={18} />
          <span>SVG</span>
        </button>
        <button className="export-btn" onClick={exportMermaid}>
          <FileCode size={18} />
          <span>Mermaid</span>
        </button>
        <button className="export-btn" onClick={exportMarkdown}>
          <FileText size={18} />
          <span>Markdown</span>
        </button>
      </div>

      <style>{`
        .export-panel {
          padding: 16px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
        }
        .export-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-secondary);
        }
        .export-buttons {
          display: flex;
          gap: 8px;
        }
        .export-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 12px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .export-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(99,102,241,0.05);
        }
      `}</style>
    </div>
  );
};

export default ExportPanel;