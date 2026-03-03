// Editor.jsx - TODO: Implement functionality
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import DiagramTypeSelector from '../components/DiagramTypeSelector';
import TextInput from '../components/TextInput';
import DiagramPreview from '../components/DiagramPreview';
import CodeEditor from '../components/CodeEditor';
import ExportPanel from '../components/ExportPanel';
import {
  Save, RefreshCw, Clock, ChevronDown,
  ChevronUp, MessageSquare, Send
} from 'lucide-react';
import toast from 'react-hot-toast';

const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [diagramType, setDiagramType] = useState('class');
  const [inputText, setInputText] = useState('');
  const [inputMode, setInputMode] = useState('text');
  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [title, setTitle] = useState('');
  const [mermaidCode, setMermaidCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [diagramData, setDiagramData] = useState(null);
  const [showTypeSelector, setShowTypeSelector] = useState(!id);
  const [showRefine, setShowRefine] = useState(false);
  const [refineText, setRefineText] = useState('');
  const [refining, setRefining] = useState(false);

  // Load existing diagram
  const loadDiagram = useCallback(async () => {
    if (!id) return;
    try {
      const res = await api.get(`/diagrams/${id}`);
      const d = res.data.diagram;
      setDiagramData(d);
      setDiagramType(d.type);
      setInputText(d.inputText);
      setMermaidCode(d.mermaidCode);
      setTitle(d.title);
      setShowTypeSelector(false);
    } catch {
      toast.error('Failed to load diagram');
      navigate('/dashboard');
    }
  }, [id, navigate]);

  useEffect(() => {
    loadDiagram();
  }, [loadDiagram]);

  // Generate diagram
  const handleGenerate = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter a description');
      return;
    }

    setLoading(true);
    try {
      let res;
      if (inputMode === 'code') {
        res = await api.post('/diagrams/analyze-code', {
          code: inputText,
          language: codeLanguage,
          title: title || undefined,
        });
      } else {
        res = await api.post('/diagrams/generate', {
          inputText,
          diagramType,
          title: title || undefined,
        });
      }

      const diagram = res.data.diagram;
      setMermaidCode(diagram.mermaidCode);
      setDiagramData(diagram);
      setTitle(diagram.title);

      // Navigate to edit URL
      if (!id) {
        navigate(`/editor/${diagram._id}`, { replace: true });
      }

      toast.success('Diagram generated!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Generation failed');
    } finally {
      setLoading(false);
    }
  };

  // Refine diagram
  const handleRefine = async () => {
    if (!refineText.trim() || !diagramData) return;

    setRefining(true);
    try {
      const res = await api.post(`/diagrams/${diagramData._id}/refine`, {
        refinementInstructions: refineText,
      });
      setMermaidCode(res.data.diagram.mermaidCode);
      setDiagramData(res.data.diagram);
      setRefineText('');
      toast.success('Diagram refined!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Refinement failed');
    } finally {
      setRefining(false);
    }
  };

  // Save manual edits
  const handleSave = async () => {
    if (!diagramData) return;
    setSaving(true);
    try {
      await api.put(`/diagrams/${diagramData._id}`, {
        title,
        mermaidCode,
      });
      toast.success('Saved!');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="editor-page">
      <div className="editor-container">
        {/* Sidebar / Input Panel */}
        <div className="editor-sidebar">
          {/* Title */}
          <div className="sidebar-section">
            <input
              type="text"
              className="input-field title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled Diagram"
            />
          </div>

          {/* Type Selector Toggle */}
          <button
            className="type-toggle"
            onClick={() => setShowTypeSelector(!showTypeSelector)}
          >
            <span>Diagram Type: <strong>{diagramType}</strong></span>
            {showTypeSelector ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showTypeSelector && (
            <div className="sidebar-section">
              <DiagramTypeSelector
                selected={diagramType}
                onSelect={(type) => {
                  setDiagramType(type);
                  setShowTypeSelector(false);
                }}
              />
            </div>
          )}

          {/* Code language selector */}
          {inputMode === 'code' && (
            <div className="sidebar-section">
              <select
                className="input-field"
                value={codeLanguage}
                onChange={(e) => setCodeLanguage(e.target.value)}
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="csharp">C#</option>
                <option value="cpp">C++</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
                <option value="php">PHP</option>
                <option value="ruby">Ruby</option>
              </select>
            </div>
          )}

          {/* Text Input */}
          <div className="sidebar-section">
            <TextInput
              value={inputText}
              onChange={setInputText}
              diagramType={diagramType}
              onGenerate={handleGenerate}
              loading={loading}
              mode={inputMode}
              onModeChange={setInputMode}
            />
          </div>

          {/* Refine Section */}
          {mermaidCode && (
            <div className="sidebar-section">
              <button
                className="refine-toggle"
                onClick={() => setShowRefine(!showRefine)}
              >
                <MessageSquare size={16} />
                <span>Refine with AI</span>
                {showRefine ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {showRefine && (
                <div className="refine-input">
                  <textarea
                    className="textarea-field"
                    value={refineText}
                    onChange={(e) => setRefineText(e.target.value)}
                    placeholder="Tell the AI what to change... e.g., 'Add a Payment class with amount and status fields' or 'Make the arrows dashed'"
                    rows={3}
                  />
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={handleRefine}
                    disabled={!refineText.trim() || refining}
                  >
                    {refining ? <div className="spinner" /> : <Send size={14} />}
                    {refining ? 'Refining...' : 'Apply Changes'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Save & Actions */}
          {diagramData && (
            <div className="sidebar-section sidebar-actions">
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? <div className="spinner" /> : <Save size={16} />}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button className="btn btn-secondary" onClick={handleGenerate} disabled={loading}>
                <RefreshCw size={16} />
                Regenerate
              </button>
            </div>
          )}

          {/* Version History */}
          {diagramData?.versions?.length > 0 && (
            <div className="sidebar-section">
              <h4 className="section-label">
                <Clock size={14} />
                Version History ({diagramData.versions.length})
              </h4>
              <div className="versions-list">
                {diagramData.versions.slice(-5).reverse().map((v, i) => (
                  <div className="version-item" key={i}>
                    <span>v{diagramData.versions.length - i}</span>
                    <span className="version-date">
                      {new Date(v.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Export */}
          {mermaidCode && (
            <ExportPanel mermaidCode={mermaidCode} diagramType={diagramType} />
          )}
        </div>

        {/* Main Preview Area */}
        <div className="editor-main">
          <DiagramPreview code={mermaidCode} diagramType={diagramType} />

          {/* Code Editor Below Preview */}
          {mermaidCode && (
            <div className="code-section">
              <CodeEditor
                code={mermaidCode}
                onChange={(newCode) => setMermaidCode(newCode)}
              />
            </div>
          )}
        </div>
      </div>

      <style>{`
        .editor-page { padding: 16px; height: calc(100vh - 70px); }
        .editor-container {
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 16px;
          height: 100%;
          max-width: 1600px;
          margin: 0 auto;
        }
        .editor-sidebar {
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-y: auto;
          padding-right: 8px;
        }
        .editor-main {
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow-y: auto;
        }
        .sidebar-section {}
        .title-input {
          font-size: 18px;
          font-weight: 600;
          background: transparent;
          border: 1px solid transparent;
          padding: 8px 12px;
          width: 100%;
        }
        .title-input:focus {
          border-color: var(--border);
          background: var(--bg-secondary);
        }
        .type-toggle {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          padding: 10px 16px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .type-toggle:hover { border-color: var(--border-light); }
        .type-toggle strong { color: var(--primary); text-transform: capitalize; }
        .refine-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 10px 16px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .refine-toggle:hover { border-color: var(--primary); color: var(--primary); }
        .refine-input {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
        }
        .refine-input .textarea-field { min-height: 80px; }
        .refine-input .btn { align-self: flex-end; }
        .sidebar-actions {
          display: flex;
          gap: 8px;
        }
        .sidebar-actions .btn { flex: 1; }
        .section-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .versions-list { display: flex; flex-direction: column; gap: 4px; }
        .version-item {
          display: flex;
          justify-content: space-between;
          padding: 6px 10px;
          background: var(--bg-primary);
          border-radius: 6px;
          font-size: 12px;
          color: var(--text-secondary);
        }
        .version-date { color: var(--text-muted); }
        .code-section { flex-shrink: 0; }
        
        @media (max-width: 1024px) {
          .editor-page { height: auto; min-height: calc(100vh - 70px); }
          .editor-container {
            grid-template-columns: 1fr;
            height: auto;
          }
          .editor-sidebar {
            overflow-y: visible;
            padding-right: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Editor;