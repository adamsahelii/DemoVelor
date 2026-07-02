import { ArrowUpRight } from 'lucide-react';
import { skinConcerns } from '../data/beautyVelorData.js';
import { useToast } from '../context/ToastContext.jsx';
import Reveal from './Reveal.jsx';
import './SkinConcerns.css';

export default function SkinConcerns() {
  const showToast = useToast();

  const handleSelect = (title) => {
    // Placeholder behavior — wire this up to real category pages later
    showToast(`Browsing "${title}" is coming soon.`);
  };

  return (
    <section id="skin-concerns" className="section skin-concerns">
      <div className="container">
        <Reveal as="div" className="section-head section-head--center">
          {/* Edit this heading in src/components/SkinConcerns.jsx */}
          <h2 className="section-title">What does your skin need today?</h2>
        </Reveal>

        <div className="concerns-grid">
          {skinConcerns.map((concern, index) => (
            <Reveal
              as="button"
              key={concern.id}
              type="button"
              className="concern-card"
              delay={(index % 3) * 0.08}
              onClick={() => handleSelect(concern.title)}
            >
              <span className="concern-image-wrap">
                <img src={concern.image} alt="" role="presentation" loading="lazy" />
                <span className="concern-image-overlay" />
              </span>

              <span className="concern-body">
                <span className="concern-title">{concern.title}</span>
                <span className="concern-description">{concern.description}</span>
              </span>

              <span className="concern-arrow" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
