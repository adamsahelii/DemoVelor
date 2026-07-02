import { trustedBrands } from '../data/beautyVelorData.js';
import Reveal from './Reveal.jsx';
import './Brands.css';

export default function Brands() {
  return (
    <section id="brands" className="section brands">
      <div className="container">
        <Reveal as="div" className="section-head section-head--center">
          {/* Edit heading or the brand list in src/data/beautyVelorData.js */}
          <h2 className="section-title">Brands we trust with your skin.</h2>
        </Reveal>

        <ul className="brands-grid">
          {trustedBrands.map((b, index) => (
            <Reveal as="li" key={b.id} className="brand-card" delay={index * 0.05}>
              <span className="brand-name">{b.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
