import { useState } from 'react';
import { X } from 'lucide-react';
import { routineQuiz, splitCampaign } from '../data/beautyVelorData.js';
import { useToast } from '../context/ToastContext.jsx';
import Reveal from './Reveal.jsx';
import './SplitCampaign.css';

export default function SplitCampaign() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [skinType, setSkinType] = useState('');
  const [goal, setGoal] = useState('');
  const showToast = useToast();

  const handleOpenQuiz = (event) => {
    event.preventDefault();
    setIsQuizOpen(true);
  };

  const handleQuizSubmit = (event) => {
    event.preventDefault();
    setIsQuizOpen(false);
    showToast(
      skinType && goal
        ? `Got it — we'll suggest picks for ${skinType.toLowerCase()} skin focused on ${goal.toLowerCase()}.`
        : 'Thanks! Explore our edit below to get started.'
    );
    setSkinType('');
    setGoal('');
  };

  return (
    <section id="routine-quiz" className="section split-campaign">
      <div className="container split-campaign-inner">
        <Reveal as="div" className="split-image-wrap">
          {/* Replace splitCampaign.image in src/data/beautyVelorData.js */}
          <img src={splitCampaign.image} alt="" role="presentation" loading="lazy" />
        </Reveal>

        <Reveal as="div" className="split-text" delay={0.1}>
          <h2 className="section-title">{splitCampaign.heading}</h2>
          <p className="section-subtitle">{splitCampaign.text}</p>
          <button type="button" className="btn btn-primary split-cta" onClick={handleOpenQuiz}>
            {splitCampaign.cta.label}
          </button>
        </Reveal>
      </div>

      {isQuizOpen && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setIsQuizOpen(false)}
        >
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quiz-heading"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close routine quiz"
              onClick={() => setIsQuizOpen(false)}
            >
              <X size={18} strokeWidth={1.8} />
            </button>

            <h3 id="quiz-heading" className="section-title" style={{ fontSize: '28px' }}>
              {routineQuiz.heading}
            </h3>
            <p className="section-subtitle" style={{ marginBottom: '28px' }}>
              {routineQuiz.text}
            </p>

            <form onSubmit={handleQuizSubmit} className="quiz-form">
              <fieldset className="quiz-field">
                <legend>What's your skin type?</legend>
                <div className="quiz-options">
                  {routineQuiz.skinTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      className={`quiz-chip ${skinType === type ? 'is-selected' : ''}`}
                      onClick={() => setSkinType(type)}
                      aria-pressed={skinType === type}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="quiz-field">
                <legend>What's your main goal?</legend>
                <div className="quiz-options">
                  {routineQuiz.goals.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`quiz-chip ${goal === item ? 'is-selected' : ''}`}
                      onClick={() => setGoal(item)}
                      aria-pressed={goal === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn btn-primary quiz-submit">
                Show My Recommendations
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
