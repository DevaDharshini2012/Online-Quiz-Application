import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import './Leaderboard.css';

const medals = ['🥇', '🥈', '🥉'];

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/quiz/leaderboard')
      .then(({ data }) => setLeaders(data.leaderboard))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"/></div>;

  return (
    <div className="lb-page page">
      <div className="container">
        <div className="lb-header text-center">
          <h1>🏆 Leaderboard</h1>
          <p className="text-secondary">Top quiz masters ranked by total score</p>
        </div>

        {leaders.length === 0 ? (
          <div className="card text-center">
            <p className="text-secondary">No scores yet. Be the first!</p>
          </div>
        ) : (
          <>
            {/* Top 3 Podium */}
            {leaders.length >= 3 && (
              <div className="podium">
                {[leaders[1], leaders[0], leaders[2]].map((l, i) => (
                  <div key={l._id} className={`podium-place place-${i}`}>
                    <div className="pod-avatar">{l.username?.[0]?.toUpperCase()}</div>
                    <p className="pod-name">{l.username}</p>
                    <p className="pod-score">{l.totalScore} pts</p>
                    <div className="pod-base" />
                  </div>
                ))}
              </div>
            )}

            {/* Full List */}
            <div className="lb-list">
              {leaders.map((l, i) => (
                <div key={l._id} className={`lb-row card ${i < 3 ? 'top-3' : ''}`}>
                  <span className="lb-rank">
                    {i < 3 ? medals[i] : `#${i + 1}`}
                  </span>
                  <div className="lb-avatar">{l.username?.[0]?.toUpperCase()}</div>
                  <div className="lb-user">
                    <p style={{fontWeight:600}}>{l.username}</p>
                    <p className="text-secondary" style={{fontSize:'0.8rem'}}>
                      {l.totalQuizzesTaken} quizzes taken
                    </p>
                  </div>
                  <div className="lb-score">
                    <span className="lb-pts">{l.totalScore}</span>
                    <span className="text-secondary" style={{fontSize:'0.75rem'}}>pts</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
