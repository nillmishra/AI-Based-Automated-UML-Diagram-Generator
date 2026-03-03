// Landing.jsx - TODO: Implement functionality
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, ArrowRight, Zap, Brain, Download,
  Code, GitBranch, Database, Workflow
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            Powered by AI
          </div>
          <h1>
            Transform Text into
            <span className="gradient-text"> UML Diagrams</span>
            <br />in Seconds
          </h1>
          <p className="hero-subtitle">
            Describe your system in plain English and let AI generate beautiful,
            accurate UML diagrams instantly. Class diagrams, sequence diagrams,
            ER diagrams, and more.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free
              <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Sign In
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>11+</strong>
              <span>Diagram Types</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>AI</strong>
              <span>Powered Generation</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>Free</strong>
              <span>To Get Started</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-inner">
          <h2>Everything You Need</h2>
          <p className="section-subtitle">
            From natural language to production-ready diagrams in one click
          </p>
          <div className="features-grid">
            {[
              { icon: Brain, title: 'AI-Powered', desc: 'Uses GPT to understand your descriptions and generate accurate Mermaid diagram code' },
              { icon: Zap, title: 'Instant Generation', desc: 'Get your diagrams in seconds, not hours. Just type and generate.' },
              { icon: Code, title: 'Code Analysis', desc: 'Paste your code and automatically extract class diagrams from it' },
              { icon: GitBranch, title: 'Version History', desc: 'Track changes and revert to any previous version of your diagrams' },
              { icon: Download, title: 'Export Anywhere', desc: 'Download as SVG, PNG, or Mermaid code for use in any tool' },
              { icon: Database, title: 'Cloud Storage', desc: 'All diagrams saved to your account, accessible anywhere' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diagram Types */}
      <section className="diagram-types-section">
        <div className="features-inner">
          <h2>Supported Diagram Types</h2>
          <p className="section-subtitle">Generate any UML or software diagram you need</p>
          <div className="types-showcase">
            {['🏗️ Class', '🔄 Sequence', '👤 Use Case', '📊 Activity', '🔀 State',
              '🗄️ ER', '📋 Flowchart', '📅 Gantt', '🧠 Mind Map', '🥧 Pie Chart', '🌿 Git Graph'
            ].map((t, i) => (
              <span className="type-pill" key={i}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <Workflow size={40} />
          <h2>Ready to Diagram Smarter?</h2>
          <p>Start generating professional UML diagrams with AI today.</p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Create Free Account
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <style>{`
        .landing { overflow-x: hidden; }
        
        .hero {
          position: relative;
          padding: 100px 24px 80px;
          text-align: center;
          overflow: hidden;
        }
        .hero-glow {
          position: absolute;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-content {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 16px;
          background: rgba(99,102,241,0.1);
          border: 1px solid rgba(99,102,241,0.3);
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          color: var(--primary-light);
          margin-bottom: 24px;
        }
        .hero h1 {
          font-size: 56px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -1px;
        }
        .gradient-text {
          background: linear-gradient(135deg, var(--primary-light), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.7;
        }
        .hero-cta { display: flex; gap: 12px; justify-content: center; margin-bottom: 48px; }
        .hero-stats { display: flex; align-items: center; justify-content: center; gap: 24px; }
        .stat { text-align: center; }
        .stat strong { display: block; font-size: 24px; color: var(--primary-light); }
        .stat span { font-size: 13px; color: var(--text-muted); }
        .stat-divider { width: 1px; height: 40px; background: var(--border); }

        .features { padding: 80px 24px; }
        .features-inner { max-width: 1100px; margin: 0 auto; text-align: center; }
        .features h2, .diagram-types-section h2, .cta-section h2 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .section-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin-bottom: 48px;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          text-align: left;
        }
        .feature-card {
          padding: 28px;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          transition: all 0.2s;
        }
        .feature-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-glow);
        }
        .feature-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99,102,241,0.1);
          border-radius: 12px;
          color: var(--primary);
          margin-bottom: 16px;
        }
        .feature-card h3 { font-size: 18px; margin-bottom: 8px; }
        .feature-card p { color: var(--text-secondary); font-size: 14px; line-height: 1.6; }

        .diagram-types-section { padding: 80px 24px; background: var(--bg-secondary); }
        .types-showcase {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
        }
        .type-pill {
          padding: 10px 20px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: 25px;
          font-size: 15px;
          font-weight: 500;
          transition: all 0.2s;
          cursor: default;
        }
        .type-pill:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
        }

        .cta-section { padding: 80px 24px; text-align: center; }
        .cta-inner {
          max-width: 500px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .cta-inner svg { color: var(--primary); }
        .cta-inner p { color: var(--text-secondary); margin-bottom: 8px; }

        @media (max-width: 768px) {
          .hero { padding: 60px 16px 40px; }
          .hero h1 { font-size: 32px; }
          .hero-subtitle { font-size: 15px; }
          .hero-cta { flex-direction: column; align-items: center; }
          .hero-stats { flex-direction: column; gap: 16px; }
          .stat-divider { width: 40px; height: 1px; }
          .features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Landing;