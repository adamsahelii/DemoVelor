import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { bestSellers } from '../data/beautyVelorData.js';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Reveal from './Reveal.jsx';
import './BestSellers.css';

export default function BestSellers() {
  const trackRef = useRef(null);
  const { addItem } = useCart();
  const showToast = useToast();

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.product-card');
    const distance = card ? card.offsetWidth + 24 : 320;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const handleAddToBag = (productName) => {
    addItem();
    showToast('Added to your ritual.');
  };

  return (
    <section id="best-sellers" className="section best-sellers">
      <div className="container">
        <div className="best-sellers-head">
          <Reveal as="div" className="section-head">
            {/* Edit heading / subtitle in src/components/BestSellers.jsx */}
            <h2 className="section-title">The Velor Edit</h2>
            <p className="section-subtitle">The products everyone comes back for.</p>
          </Reveal>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Scroll to previous products"
              onClick={() => scrollByCard(-1)}
            >
              <ChevronLeft size={20} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Scroll to next products"
              onClick={() => scrollByCard(1)}
            >
              <ChevronRight size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="product-track scroll-hide" ref={trackRef}>
          {bestSellers.map((product, index) => (
            <Reveal as="article" key={product.id} className="product-card" delay={index * 0.06}>
              <div className="product-image-wrap">
                <img src={product.image} alt="" role="presentation" loading="lazy" />
                <span className="badge product-badge">{product.badge}</span>
              </div>

              <div className="product-body">
                <p className="product-brand">{product.brand}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-benefit">{product.benefit}</p>

                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-pill-sm add-to-bag-btn"
                    onClick={() => handleAddToBag(product.name)}
                    aria-label={`Add ${product.name} to bag`}
                  >
                    <Plus size={15} strokeWidth={2} />
                    Add to Bag
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
