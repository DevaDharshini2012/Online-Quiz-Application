import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../utils/api';
import './Quiz.css';

const QUESTION_TIME = 30; // seconds per question

const Quiz = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const difficulty = searchParams.get('difficulty') || 'medium';
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [quizStartTime] = useState(Date.now());

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await API.get(`/quiz/start/${categoryId}?difficulty=${difficulty}&limit=10`);
        setQuestions(data.questions);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load quiz');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [categoryId, difficulty, navigate]);

  const handleNext = useCallback(() => {
    const questionId = questions[current]._id;
    const newAnswers = [...answers, {
      questionId,
      selectedAnswer: selected ?? -1,
      timeTaken: QUESTION_TIME - timeLeft
    }];
    setAnswers(newAnswers);
    setSelected(null);
    setTimeLeft(QUESTION_TIME);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      submitQuiz(newAnswers);
    }
  }, [current, selected, answers, timeLeft, questions]);

  // Timer
  useEffect(() => {
    if (loading || questions.length === 0) return;
    if (timeLeft === 0) { handleNext(); return; }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, loading, questions.length, handleNext]);

  const submitQuiz = async (finalAnswers) => {
    setSubmitting(true);
    try {
      const timeTaken = Math.round((Date.now() - quizStartTime) / 1000);
      const { data } = await API.post('/quiz/submit', {
        categoryId,
        answers: finalAnswers,
        timeTaken,
        difficulty
      });
      navigate(`/results/${data.result._id}`);
    } catch (err) {
      toast.error('Failed to submit quiz');
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (submitting) return (
    <div className="loading-screen">
      <div style={{textAlign:'center'}}>
        <div className="spinner" style={{margin:'0 auto 1rem'}} />
        <p>Calculating results...</p>
      </div>
    </div>
  );

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;
  const timerPct = (timeLeft / QUESTION_TIME) * 100;

  return (
    <div className="quiz-page page">
      <div className="container quiz-container">
        {/* Progress Header */}
        <div className="quiz-header">
          <div className="quiz-meta">
            <span className={`badge badge-${difficulty}`}>{difficulty}</span>
            <span className="q-counter">Question {current + 1} / {questions.length}</span>
          </div>
          <div className={`timer ${timeLeft <= 10 ? 'danger' : ''}`}>
            <div className="timer-ring" style={{'--pct': `${timerPct}%`}}>
              <span>{timeLeft}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill" style={{width: `${progress}%`}} />
        </div>

        {/* Question */}
        <div className="question-card card">
          <h2 className="question-text">{q.question}</h2>
          <div className="options-grid">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`option-btn ${selected === i ? 'selected' : ''}`}
                onClick={() => setSelected(i)}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-footer">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleNext}
          >
            {current + 1 === questions.length ? '🏁 Submit Quiz' : 'Next Question →'}
          </button>
          <p className="text-secondary" style={{fontSize:'0.82rem', marginTop:'0.5rem'}}>
            {selected === null ? 'You can skip — timer will auto-advance' : 'Answer selected ✓'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
