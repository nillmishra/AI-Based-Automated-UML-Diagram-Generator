// DiagramPreview.jsx - TODO: Implement functionality
import React, { useEffect, useRef, useState, useCallback } from 'react';
import mermaid from 'mermaid';
import {
  ZoomIn, ZoomOut, RotateCcw, Maximize2,
  Download, Copy, Check
} from 'lucide-react';
import toast from 'react-hot-toast';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  themeVariables: {
    primaryColor: '#6366f1',
    primaryTextColor: '#f1f5f9',
    primaryBorderColor: '#818cf8',
    lineColor: '#94a3b8',
    secondaryColor: '#1e293b',
    tertiaryColor: '#334155',
    noteBkgColor: '#334155',
    noteTextColor: '#f1f5f9',
    fontFamily: 'Inter, sans-serif',
  },
  securityLevel: 'loose',
  flowchart: { curve: 'basis', padding: 20 },
});

const DiagramPreview = ({ code, diagramType }) => {
  const containerRef = useRef(null);
  const svgContainerRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [rendering, setRendering] = useState(false);

  const renderDiagram = useCallback(async () => {
    if (!code || !svgContainerRef.current) return;

    setRendering(true);
    setError(null);

    try {
      svgContainerRef.current.innerHTML = '';
      const id = `mermaid-${Date.now()}`;
      const { svg } = await mermaid.render(id, code);
      svgContainerRef.current.innerHTML = svg;

      // Style the SVG
      const svgElement = svgContainerRef.current.querySelector('svg');
      if (svgElement) {
        svgElement.style.maxWidth = '100%';
        svgElement.style.height = 'auto';
      }
    } catch (err) {
      console.error('Mermaid render error:', err);
      setError(err.message || 'Failed to render diagram');
    } finally {
      setRendering(false);
    }
  }, [code]);

  useEffect(() => {
    renderDiagram();
  }, [renderDiagram]);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.2, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.2, 0.3));
  const handleReset = () => setZoom(1);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Mermaid code copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDownloadSVG = () => {
    const svgElement = svgContainerRef.current?.querySelector('svg');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagramType || 'diagram'}-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('SVG downloaded!');
  };

  const handleDownloadPNG = async () => {
    const svgElement = svgContainerRef.current?.querySelector('svg');
    if (!svgElement) return;

    try {
      const svgData = new XMLSerializer().serializeToString(svgElement);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        canvas.width = img.width * 2;
        canvas.height = img.height * 2;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${diagramType || 'diagram'}-${Date.now()}.png`;
          a.click();
          URL.revokeObjectURL(url);
          toast.success('PNG downloaded!');
        });
      };

      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    } catch {
      toast.error('Failed to export PNG');
    }
  };

  if (!code) {
    return (
      <div className="preview-empty">
        <div className="preview-empty-icon">📊</div>
        <h3>No diagram yet</h3>
        <p>Enter a description and click "Generate" to create your UML diagram</p>
      </div>
    );
  }

  return (
    <div className="diagram-preview" ref={containerRef}>
      <div className="preview-toolbar">
        <div className="toolbar-left">
          <span className="preview-label">Preview</span>
          {rendering && <div className="spinner" />}
        </div>
        <div className="toolbar-actions">
          <button className="btn btn-ghost btn-sm" onClick={handleZoomOut} title="Zoom out">
            <ZoomOut size={16} />
          </button>
          <span className="zoom-level">{Math.round(zoom * 100)}%</span>
          <button className="btn btn-ghost btn-sm" onClick={handleZoomIn} title="Zoom in">
            <ZoomIn size={16} />
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleReset} title="Reset zoom">
            <RotateCcw size={16} />
          </button>
          <div className="toolbar-divider" />
          <button className="btn btn-ghost btn-sm" onClick={handleCopyCode} title="Copy code">
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleDownloadSVG} title="Download SVG">
            <Download size={16} />
            SVG
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleDownloadPNG} title="Download PNG">
            <Download size={16} />
            PNG
          </button>
        </div>
      </div>

      {error ? (
        <div className="preview-error">
          <h4>⚠️ Render Error</h4>
          <p>{error}</p>
          <p className="error-hint">Try refining your input or editing the Mermaid code directly.</p>
        </div>
      ) : (
        <div
          className="preview-canvas"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
        >
          <div ref={svgContainerRef} className="svg-container" />
        </div>
      )}

      <style>{`
        .diagram-preview {
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--bg-card);
          display: flex;
          flex-direction: column;
        }
        .preview-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 8px;
        }
        .toolbar-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .preview-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .zoom-level {
          font-size: 12px;
          color: var(--text-muted);
          min-width: 40px;
          text-align: center;
        }
        .toolbar-divider {
          width: 1px;
          height: 20px;
          background: var(--border);
          margin: 0 4px;
        }
        .preview-canvas {
          flex: 1;
          overflow: auto;
          padding: 24px;
          min-height: 300px;
          display: flex;
          justify-content: center;
          transition: transform 0.2s;
        }
        .svg-container {
          display: flex;
          justify-content: center;
          width: 100%;
        }
        .svg-container svg {
          max-width: 100%;
          height: auto;
        }
        .preview-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 24px;
          text-align: center;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--bg-card);
          min-height: 300px;
        }
        .preview-empty-icon { font-size: 48px; margin-bottom: 16px; }
        .preview-empty h3 { font-size: 18px; color: var(--text-primary); margin-bottom: 8px; }
        .preview-empty p { color: var(--text-muted); font-size: 14px; }
        .preview-error {
          padding: 24px;
          margin: 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-sm);
        }
        .preview-error h4 { color: var(--danger); margin-bottom: 8px; }
        .preview-error p { color: var(--text-secondary); font-size: 13px; }
        .error-hint { margin-top: 8px; font-style: italic; color: var(--text-muted) !important; }
      `}</style>
    </div>
  );
};

export default DiagramPreview;