import { Instagram } from 'lucide-react';
import { brand, footer } from '../data/beautyVelorData.js';
import './Footer.css';

// Lucide doesn't ship TikTok / WhatsApp glyphs, so these are small
// hand-drawn inline SVG icons instead of an extra icon dependency.
function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.16-1.43V14.6a4.86 4.86 0 1 1-4.86-4.86c.17 0 .33.01.5.03v2.46a2.4 2.4 0 1 0 1.7 2.29V2h2.4a4.28 4.28 0 0 0 3.42 4.2v2.4a6.6 6.6 0 0 1-2.4-.46v4.46a6.6 6.6 0 1 0 6.6-6.6V2h-2.4v3.6c.4.13.81.21 1.2.21" />
    </svg>
  );
}

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M12 2.1a9.9 9.9 0 0 0-8.5 15l-1 4 4.1-1.07A9.9 9.9 0 1 0 12 2.1Zm0 1.8a8.1 8.1 0 0 1 6.83 12.45l-.18.28.55 2.05-2.1-.55-.28.16A8.1 8.1 0 1 1 12 3.9Zm-3.07 3.9c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.23 0 1.32.97 2.6 1.1 2.78.13.18 1.87 2.96 4.6 4.04 2.27.9 2.73.72 3.22.67.5-.04 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.12-.25-.18-.5-.31-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.62.13-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.62-1.55-.86-2.12-.22-.55-.45-.47-.62-.48Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo">{brand.name.toUpperCase()}</span>
          <p className="footer-description">{footer.description}</p>

          <div className="footer-social">
            <a href={footer.social.instagram} target="_blank" rel="noreferrer" aria-label="Beauty Velor on Instagram">
              <Instagram size={18} strokeWidth={1.6} />
            </a>
            <a href={footer.social.tiktok} target="_blank" rel="noreferrer" aria-label="Beauty Velor on TikTok">
              <TikTokIcon />
            </a>
            <a href={footer.social.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Beauty Velor on WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            {/* Edit links in src/data/beautyVelorData.js */}
            <h3 className="footer-heading">Shop</h3>
            <ul>
              {footer.shopLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Customer Care</h3>
            <ul>
              {footer.careLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>{footer.copyright}</p>
      </div>
    </footer>
  );
}
