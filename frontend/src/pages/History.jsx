// History.jsx - TODO: Implement functionality
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import DiagramCard from '../components/DiagramCard';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { diagramTypes } from '../utils/diagramTemplates';
import toast from 'react-hot-toast';

const History = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [diagrams, setDiagrams] = useState([]);
  const [pagination, setPagination] = useState({ current: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || '');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const fetchDiagrams = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        sortBy,
        order: sortOrder,
      });
      if (typeFilter) params.set('type', typeFilter);
      if (search) params.set('search', search);
      if (searchParams.get('project')) params.set('projectId', searchParams.get('project'));

      const res = await api.get(`/diagrams?${params}`);
      setDiagrams(res.data.diagrams);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load diagrams');
    } finally {
      setLoading(false);
    }
  }, [typeFilter, search, sortBy, sortOrder, searchParams]);

  useEffect(() => {
    fetchDiagrams();
  }, [fetchDiagrams]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDiagrams(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this diagram?')) return;
    try {
      await api.delete(`/diagrams/${id}`);
      toast.success('Deleted');
      fetchDiagrams(pagination.current);
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="history-page">
      <div className="history-inner">
        <div className="history-header">
          <h1>Diagram History</h1>
          <p>{pagination.total} total diagrams</p>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <form className="search-form" onSubmit={handleSearch}>
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="input-field search-input"
              placeholder="Search diagrams..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <div className="filter-controls">
            <select
              className="input-field filter-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="">All Types</option>
              {diagramTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>

            <select
              className="input-field filter-select"
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [s, o] = e.target.value.split('-');
                setSortBy(s);
                setSortOrder(o);
              }}
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
              <option value="title-asc">Title A-Z</option>
              <option value="title-desc">Title Z-A</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="loading-overlay">
            <div className="spinner spinner-lg" />
            <p>Loading diagrams...</p>
          </div>
        ) : diagrams.length === 0 ? (
          <div className="empty-state">
            <p>No diagrams found. Try adjusting your filters or create a new diagram.</p>
          </div>
        ) : (
          <>
            <div className="history-grid">
              {diagrams.map((d) => (
                <DiagramCard key={d._id} diagram={d} onDelete={handleDelete} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.current <= 1}
                  onClick={() => fetchDiagrams(pagination.current - 1)}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <span className="page-info">
                  Page {pagination.current} of {pagination.pages}
                </span>
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.current >= pagination.pages}
                  onClick={() => fetchDiagrams(pagination.current + 1)}
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        .history-page { padding: 24px; }
        .history-inner { max-width: 1200px; margin: 0 auto; }
        .history-header { margin-bottom: 24px; }
        .history-header h1 { font-size: 28px; font-weight: 700; }
        .history-header p { color: var(--text-muted); font-size: 14px; margin-top: 4px; }
        .filters-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .search-form {
          flex: 1;
          min-width: 250px;
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input { width: 100%; padding-left: 44px; }
        .filter-controls { display: flex; gap: 8px; }
        .filter-select { min-width: 150px; }
        .history-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
        }
        .page-info { font-size: 14px; color: var(--text-secondary); }
        .empty-state {
          padding: 60px;
          text-align: center;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px dashed var(--border);
          border-radius: var(--radius);
        }
        @media (max-width: 768px) {
          .filters-bar { flex-direction: column; }
          .filter-controls { flex-direction: column; }
          .filter-select { min-width: auto; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default History;