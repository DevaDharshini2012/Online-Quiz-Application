import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/auth/profile'), API.get('/results/my')])
      .then(([pRes, rRes]) => {
        setProfile(pRes.data.user);
        setResults(rRes.data.results);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"/></div>;

  const avgScore = results.length > 0
    ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length)
    : 0;

  return (
    <div className="profile-page page">
      <div className="container">
        <div className="profile-header card">
          <div className="avatar-large">{profile?.username?.[0]?.toUpperCase()}</div>
          <div>
            <h1>{profile?.username}</h1>
            <p className="text-secondary">{profile?.email}</p>
            <p className="text-secondary" style={{fontSize:'0.8rem'}}>
              Joined {new Date(profile?.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="profile-stats">
            <div className="p-stat"><span className="p-val">{profile?.totalQuizzesTaken || 0}</span><span className="p-label">Quizzes</span></div>
            <div className="p-stat"><span className="p-val">{profile?.totalScore || 0}</span><span className="p-label">Points</span></div>
            <div className="p-stat"><span className="p-val">{avgScore}%</span><span className="p-label">Avg Score</span></div>
          </div>
        </div>

        <h2 style={{margin:'2rem 0 1rem'}}>Recent Quizzes</h2>
        {results.length === 0 ? (
          <div className="card text-center">
            <p className="text-secondary">No quizzes taken yet.</p>
            <Link to="/dashboard" className="btn btn-primary mt-2">Start a Quiz</Link>
          </div>
        ) : (
          <div className="results-list">
            {results.map(r => (
              <Link to={`/results/${r._id}`} key={r._id} className="result-row card">
                <div className="result-cat">
                  <span style={{fontSize:'1.5rem'}}>{r.category?.icon}</span>
                  <div>
                    <p style={{fontWeight:600}}>{r.category?.name}</p>
                    <p className="text-secondary" style={{fontSize:'0.82rem'}}>
                      {new Date(r.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="result-score">
                  <span className={`score-pct ${r.percentage >= 70 ? 'text-success' : r.percentage >= 40 ? '' : 'text-danger'}`}>
                    {r.percentage}%
                  </span>
                  <span className="text-secondary" style={{fontSize:'0.8rem'}}>
                    {r.correctAnswers}/{r.totalQuestions} correct
                  </span>
                </div>
                <span className={`badge badge-${r.difficulty}`}>{r.difficulty}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
