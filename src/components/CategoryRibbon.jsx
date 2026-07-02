import { categoryRibbon } from '../data/beautyVelorData.js';
import './CategoryRibbon.css';

// Renders the category list twice back-to-back so the CSS marquee
// animation can loop seamlessly from one copy into the next.
export default function CategoryRibbon() {
  const items = [...categoryRibbon, ...categoryRibbon];

  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track">
        {items.map((item, index) => (
          <span className="ribbon-item" key={`${item}-${index}`}>
            {item}
            <span className="ribbon-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
