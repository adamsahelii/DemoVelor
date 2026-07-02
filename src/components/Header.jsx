import { useEffect, useState } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { announcement, brand, navLinks, whatsappLink } from '../data/beautyVelorData.js';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { count } = useCart();
  const showToast = useToast();

  // Subtle shadow once the page scrolls past the top
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu overlay is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = () => setIsMobileMenuOpen(false);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      {/* 1. Announcement bar — edit text in src/data/beautyVelorData.js */}
      <div className="announcement-bar">
        <p>
          {announcement}{' '}
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="announcement-link">
            WhatsApp us
          </a>
        </p>
      </div>

      {/* 2. Sticky navigation */}
      <nav className="main-nav container" aria-label="Primary">
        <a href="#top" className="logo" aria-label="Beauty Velor home">
          {brand.name.toUpperCase()}
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search products"
            onClick={() => showToast('Search is a demo in this preview.')}
          >
            <Search size={20} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="icon-btn bag-btn"
            aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
            onClick={() => showToast('Your bag is a demo in this preview.')}
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            {count > 0 && <span className="bag-count">{count}</span>}
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={22} strokeWidth={1.6} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-menu-top">
          <span className="logo">{brand.name.toUpperCase()}</span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close menu"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} strokeWidth={1.6} />
          </button>
        </div>

        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={handleNavClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mobile-menu-tagline">{brand.tagline}</p>
      </div>
    </header>
  );
}
