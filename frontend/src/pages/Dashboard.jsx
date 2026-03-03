// Dashboard.jsx - TODO: Implement functionality
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import DiagramCard from '../components/DiagramCard';
import ProjectCard from '../components/ProjectCard';
import {
  Plus, FolderPlus, BarChart3, Layers,
  TrendingUp, Zap
} from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [diagrams, setDiagrams] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectColor, setNewProjectColor] = useState('#6366f1');

  const loadData = useCallback(async () => {
    try {
      const [statsRes, diagramsRes, projectsRes] = await Promise.all([
        api.get('/diagrams/stats'),
        api.get('/diagrams?limit=6'),
        api.get('/projects')
      ]);
      setStats(statsRes.data);
      setDiagrams(diagramsRes.data.diagrams);
      setProjects(projectsRes.data.projects);
    } catch (err) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const createProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    try {
      await api.post('/projects', { name: newProjectName, color: newProjectColor });
      setNewProjectName('');
      setShowNewProject(false);
      toast.success('Project created!');
      loadData();
    } catch (err) {
      toast.error('Failed to create project');
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project? Diagrams will be kept.')) return;
    try {
      await api.delete(`/projects/${id}`);
      toast.success('Project deleted');
      loadData();
    } catch {
      toast.error('Delete failed');
    }
  };

  const deleteDiagram = async (id) => {
    if (!window.confirm('Delete this diagram?')) return;
    try {
      await api.delete(`/diagrams/${id}`);
      toast.success('Diagram deleted');
      loadData();
    } catch {
      toast.error('Delete failed');
    }
  };

  if (loading) {
    return (
      <div className="loading-overlay" style={{ minHeight: '80vh' }}>
        <div className="spinner spinner-lg" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-inner">
        {/* Header */}
        <div className="dash-header">
          <div>
            <h1>Welcome, {user?.name?.split(' ')[0]} 👋</h1>
            <p>Manage your diagrams and projects</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/editor')}>
            <Plus size={18} />
            New Diagram
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>
              <Layers size={22} />
            </div>
            <div>
              <div className="stat-value">{stats?.totalDiagrams || 0}</div>
              <div className="stat-label">Total Diagrams</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
              <BarChart3 size={22} />
            </div>
            <div>
              <div className="stat-value">{stats?.diagramsByType?.length || 0}</div>
              <div className="stat-label">Types Used</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              <TrendingUp size={22} />
            </div>
            <div>
              <div className="stat-value">{projects.length}</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(236,72,153,0.1)', color: '#ec4899' }}>
              <Zap size={22} />
            </div>
            <div>
              <div className="stat-value">{(stats?.totalTokensUsed || 0).toLocaleString()}</div>
              <div className="stat-label">AI Tokens Used</div>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="dash-section">
          <div className="section-header">
            <h2>Projects</h2>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowNewProject(!showNewProject)}
            >
              <FolderPlus size={16} />
              New Project
            </button>
          </div>

          {showNewProject && (
            <form className="new-project-form" onSubmit={createProject}>
              <input
                type="text"
                className="input-field"
                placeholder="Project name"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                autoFocus
              />
              <input
                type="color"
                value={newProjectColor}
                onChange={(e) => setNewProjectColor(e.target.value)}
                className="color-picker"
              />
              <button type="submit" className="btn btn-primary btn-sm">Create</button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowNewProject(false)}
              >
                Cancel
              </button>
            </form>
          )}

          {projects.length === 0 ? (
            <div className="empty-state">
              <p>No projects yet. Create one to organize your diagrams.</p>
            </div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onClick={() => navigate(`/history?project=${project._id}`)}
                  onDelete={deleteProject}
                  onEdit={() => {}}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recent Diagrams */}
        <div className="dash-section">
          <div className="section-header">
            <h2>Recent Diagrams</h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => navigate('/history')}
            >
              View All →
            </button>
          </div>

          {diagrams.length === 0 ? (
            <div className="empty-state">
              <p>No diagrams yet. Click "New Diagram" to get started!</p>
            </div>
          ) : (
            <div className="diagrams-grid">
              {diagrams.map((diagram) => (
                <DiagramCard
                  key={diagram._id}
                  diagram={diagram}
                  onDelete={deleteDiagram}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dashboard { padding: 24px; }
        .dashboard-inner { max-width: 1200px; margin: 0 auto; }
        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .dash-header h1 { font-size: 28px; font-weight: 700; }
        .dash-header p { color: var(--text-muted); font-size: 14px; margin-top: 4px; }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 40px;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
        }
        .stat-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
        }
        .stat-value { font-size: 24px; font-weight: 700; }
        .stat-label { font-size: 13px; color: var(--text-muted); }
        .dash-section { margin-bottom: 40px; }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .section-header h2 { font-size: 20px; font-weight: 600; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }
        .diagrams-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }
        .new-project-form {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }
        .new-project-form .input-field { flex: 1; min-width: 200px; }
        .color-picker {
          width: 40px;
          height: 40px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          background: none;
          padding: 2px;
        }
        .empty-state {
          padding: 40px;
          text-align: center;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px dashed var(--border);
          border-radius: var(--radius);
        }
        @media (max-width: 768px) {
          .dash-header { flex-direction: column; align-items: flex-start; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;