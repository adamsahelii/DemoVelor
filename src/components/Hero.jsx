import { hero } from '../data/beautyVelorData.js';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      {/* Replace hero.image in src/data/beautyVelorData.js with your own editorial photo */}
      <div className="hero-bg">
        <img src={hero.image} alt="" role="presentation" />
        <div className="hero-overlay" />
      </div>

      <div className="glow-blob hero-glow" aria-hidden="true" />

      <div className="container hero-content">
        <p className="eyebrow hero-eyebrow hero-enter" style={{ '--enter-delay': '0.05s' }}>
          {hero.eyebrow}
        </p>
        <h1 className="hero-heading hero-enter" style={{ '--enter-delay': '0.18s' }}>
          {hero.heading}
        </h1>
        <p className="hero-text hero-enter" style={{ '--enter-delay': '0.32s' }}>
          {hero.text}
        </p>

        <div className="hero-actions hero-enter" style={{ '--enter-delay': '0.46s' }}>
          <a href={hero.primaryCta.href} className="btn btn-primary">
            {hero.primaryCta.label}
          </a>
          <a href={hero.secondaryCta.href} className="btn btn-outline-light">
            {hero.secondaryCta.label}
          </a>
        </div>

        <p className="hero-trust hero-enter" style={{ '--enter-delay': '0.58s' }}>
          {hero.trustNote}
        </p>
      </div>
    </section>
  );
}
