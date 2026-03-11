import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, statsRes] = await Promise.all([
          API.get('/categories'),
          API.get('/results/stats/summary')
        ]);
        setCategories(catRes.data.categories);
        setStats(statsRes.data.stats);
      } catch (err) {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const startQuiz = (categoryId) => {
    navigate(`/quiz/${categoryId}?difficulty=${selectedDifficulty}`);
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="dashboard page">
      <div className="container">
        <div className="dash-header">
          <div>
            <h1>Welcome back, <span className="gradient-text">{user?.username}</span> 👋</h1>
            <p className="text-secondary">Pick a category and start your quiz!</p>
          </div>
          {stats && (
            <div className="stat-chips">
              <div className="stat-chip">
                <span className="stat-val">{stats.total}</span>
                <span className="stat-label">Quizzes</span>
              </div>
              <div className="stat-chip">
                <span className="stat-val">{stats.avgScore}%</span>
                <span className="stat-label">Avg Score</span>
              </div>
              <div className="stat-chip">
                <span className="stat-val">{stats.best}%</span>
                <span className="stat-label">Best</span>
              </div>
            </div>
          )}
        </div>

        <div className="difficulty-picker">
          <span className="text-secondary" style={{fontSize:'0.9rem',fontWeight:500}}>Difficulty:</span>
          {['easy','medium','hard'].map(d => (
            <button
              key={d}
              className={`diff-btn badge badge-${d} ${selectedDifficulty === d ? 'selected' : ''}`}
              onClick={() => setSelectedDifficulty(d)}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        <h2 className="section-label">Choose a Category</h2>
        <div className="categories-grid">
          {categories.map(cat => (
            <div key={cat._id} className="cat-card card" onClick={() => startQuiz(cat._id)} style={{'--cat-color': cat.color}}>
              <div className="cat-icon">{cat.icon}</div>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <p className="text-secondary">{cat.description}</p>
                <span className="cat-count">{cat.totalQuestions} questions</span>
              </div>
              <div className="cat-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
