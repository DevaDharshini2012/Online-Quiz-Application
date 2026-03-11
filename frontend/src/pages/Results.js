import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../utils/api';
import './Results.css';

const Results = () => {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    API.get(`/results/${resultId}`)
      .then(({ data }) => setResult(data.result))
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false));
  }, [resultId, navigate]);

  if (loading) return <div className="loading-screen"><div className="spinner"/></div>;
  if (!result) return null;

  const { percentage, correctAnswers, totalQuestions, score, timeTaken, category, questions: qs } = result;
  const grade = percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'D';
  const gradeColor = percentage >= 80 ? 'var(--success)' : percentage >= 60 ? 'var(--warning)' : 'var(--danger)';
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  return (
    <div className="results-page page">
      <div className="container results-container">
        {/* Score Card */}
        <div className="score-card card">
          <div className="score-header">
            <span className="cat-badge">{category?.icon} {category?.name}</span>
            <h1>Quiz Complete!</h1>
          </div>
          <div className="score-circle" style={{'--grade-color': gradeColor}}>
            <div className="score-inner">
              <span className="grade">{grade}</span>
              <span className="pct">{percentage}%</span>
            </div>
          </div>
          <div className="score-stats">
            <div className="score-stat">
              <span className="s-val text-success">✓ {correctAnswers}</span>
              <span className="s-label">Correct</span>
            </div>
            <div className="score-stat">
              <span className="s-val text-danger">✗ {totalQuestions - correctAnswers}</span>
              <span className="s-label">Wrong</span>
            </div>
            <div className="score-stat">
              <span className="s-val" style={{color:'var(--accent-light)'}}>🏅 {score}</span>
              <span className="s-label">Points</span>
            </div>
            <div className="score-stat">
              <span className="s-val">⏱ {minutes}:{String(seconds).padStart(2,'0')}</span>
              <span className="s-label">Time</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="result-actions">
          <Link to="/dashboard" className="btn btn-primary">Play Again</Link>
          <button className="btn btn-secondary" onClick={() => setShowAnswers(!showAnswers)}>
            {showAnswers ? 'Hide Answers' : 'Review Answers'}
          </button>
          <Link to="/leaderboard" className="btn btn-secondary">🏆 Leaderboard</Link>
        </div>

        {/* Answer Review */}
        {showAnswers && qs && (
          <div className="answers-review">
            <h2 style={{marginBottom:'1rem'}}>Answer Review</h2>
            {qs.map((q, i) => (
              <div key={i} className={`answer-card card ${q.isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="answer-header">
                  <span className={`answer-badge ${q.isCorrect ? 'badge-easy' : 'badge-hard'} badge`}>
                    {q.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                  <span className="text-secondary" style={{fontSize:'0.82rem'}}>Q{i+1}</span>
                </div>
                <p className="answer-question">{q.question?.question}</p>
                {q.question?.options && (
                  <div className="answer-options">
                    {q.question.options.map((opt, idx) => (
                      <div key={idx} className={`answer-opt ${idx === q.question.correctAnswer ? 'correct-opt' : ''} ${idx === q.selectedAnswer && !q.isCorrect ? 'wrong-opt' : ''}`}>
                        <span>{String.fromCharCode(65 + idx)}.</span> {opt}
                        {idx === q.question.correctAnswer && <span className="opt-tag">✓ Correct</span>}
                        {idx === q.selectedAnswer && !q.isCorrect && <span className="opt-tag wrong">Your answer</span>}
                      </div>
                    ))}
                  </div>
                )}
                {q.question?.explanation && (
                  <div className="explanation">💡 {q.question.explanation}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
