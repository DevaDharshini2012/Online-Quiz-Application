import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();
  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">🎯 Real-time Quiz Platform</div>
          <h1 className="hero-title">
            Test Your <span className="gradient-text">Knowledge</span><br />
            Beat The Clock
          </h1>
          <p className="hero-subtitle">
            Challenge yourself with hundreds of questions across multiple categories.
            Track your progress, climb the leaderboard, and master every topic.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg">Start Quiz →</Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
                <Link to="/login" className="btn btn-secondary btn-lg">Sign In</Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="features container">
        <h2 className="section-title text-center">Why QuizMaster?</h2>
        <div className="features-grid">
          {[
            { icon: '⚡', title: 'Real-time Feedback', desc: 'Instant results and explanations after every question' },
            { icon: '📊', title: 'Track Progress', desc: 'Detailed stats and history to monitor your improvement' },
            { icon: '🏆', title: 'Leaderboard', desc: 'Compete globally and see where you rank' },
            { icon: '🎯', title: 'Multiple Categories', desc: 'JavaScript, Science, History, and many more topics' },
            { icon: '⏱️', title: 'Timed Challenges', desc: 'Test your speed and accuracy under pressure' },
            { icon: '🔐', title: 'Secure Auth', desc: 'JWT-based authentication for safe access' },
          ].map((f, i) => (
            <div className="feature-card card" key={i}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p className="text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
