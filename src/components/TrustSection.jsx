import { ShieldCheck, Truck, MessageCircle, Sparkles } from 'lucide-react';
import { trustFeatures } from '../data/beautyVelorData.js';
import Reveal from './Reveal.jsx';
import './TrustSection.css';

// Maps each trust feature id to a line icon
const icons = {
  authentic: ShieldCheck,
  delivery: Truck,
  support: MessageCircle,
  curated: Sparkles,
};

export default function TrustSection() {
  return (
    <section id="trust" className="section trust-section">
      <div className="container">
        <div className="trust-grid">
          {trustFeatures.map((feature, index) => {
            const Icon = icons[feature.id];
            return (
              <Reveal as="div" key={feature.id} className="trust-card" delay={index * 0.08}>
                <span className="trust-icon">
                  <Icon size={26} strokeWidth={1.4} />
                </span>
                <h3 className="trust-title">{feature.title}</h3>
                <p className="trust-text">{feature.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
