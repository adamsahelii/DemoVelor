import { routineSteps } from '../data/beautyVelorData.js';
import Reveal from './Reveal.jsx';
import './RoutineSteps.css';

export default function RoutineSteps() {
  return (
    <section className="section routine-steps">
      <div className="container">
        <Reveal as="div" className="section-head section-head--center">
          {/* Edit heading in src/components/RoutineSteps.jsx */}
          <h2 className="section-title">Start with the essentials.</h2>
        </Reveal>

        <div className="routine-grid">
          {routineSteps.map((step, index) => (
            <Reveal as="article" key={step.number} className="routine-card" delay={index * 0.08}>
              <div className="routine-image-wrap">
                <img src={step.image} alt="" role="presentation" loading="lazy" />
                <span className="routine-number">{step.number}</span>
              </div>
              <h3 className="routine-title">{step.title}</h3>
              <p className="routine-text">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
