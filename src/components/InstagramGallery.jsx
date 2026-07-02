import { Instagram } from 'lucide-react';
import { brand, footer, galleryImages } from '../data/beautyVelorData.js';
import Reveal from './Reveal.jsx';
import './InstagramGallery.css';

export default function InstagramGallery() {
  return (
    <section className="section gallery-section">
      <div className="container">
        <Reveal as="div" className="gallery-head">
          {/* Edit heading / handle in src/components/InstagramGallery.jsx and beautyVelorData.js */}
          <h2 className="section-title">Velor in real life</h2>
          <a
            href={footer.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="gallery-handle"
          >
            <Instagram size={18} strokeWidth={1.6} />
            Follow {brand.instagramHandle}
          </a>
        </Reveal>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <Reveal
              as="div"
              key={item.id}
              className={`gallery-item gallery-item-${index + 1}`}
              delay={(index % 4) * 0.06}
            >
              <img src={item.image} alt="" role="presentation" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
