import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'New Arrivals', category: 'All' },
  { label: 'Women', category: 'Women' },
  { label: 'Men', category: 'Men' },
  { label: 'Accessories', category: 'Accessories' },
];

const CARE_LINKS = [
  'Contact Us',
  'Shipping Information',
  'Returns',
  'FAQs',
];

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M10.5 19.5c.3-1.4.9-3.9 1.2-5.1.3.6 1.2 1.1 2.1 1.1 2.6 0 4.2-2.4 4.2-5.2 0-2.6-2.1-4.5-5-4.5-3.6 0-5.4 2.4-5.4 4.8 0 1.2.6 2.5 1.7 2.9.2.1.3 0 .3-.2l.3-1.1c0-.1 0-.2-.1-.3-.4-.4-.6-1-.6-1.7 0-1.7 1.3-3.2 3.5-3.2 1.9 0 3.1 1.2 3.1 2.9 0 2-1 3.6-2.4 3.6-.8 0-1.4-.6-1.2-1.4.2-1 .7-2 .7-2.7 0-.6-.3-1.1-1-1.1-.8 0-1.4.8-1.4 1.9 0 .7.2 1.2.2 1.2l-1 4.3c-.2 1-.3 2.1-.1 3" />
    </svg>
  );
}

function Footer({ onSelectCategory }) {
  const handleExploreClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            VÉNORA
          </a>
          <p className="footer-tagline">Elegance in Every Detail.</p>
          <p className="footer-description">
            A modern luxury fashion house crafting considered essentials with
            timeless silhouettes, fine materials, and quiet sophistication.
          </p>
        </div>

        {/* Explore Column */}
        <div className="footer-column">
          <h3 className="footer-heading">Explore</h3>
          <ul className="footer-links">
            {EXPLORE_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href="#products"
                  className="footer-link"
                  onClick={() => handleExploreClick(item.category)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Care Column */}
        <div className="footer-column">
          <h3 className="footer-heading">Customer Care</h3>
          <ul className="footer-links">
            {CARE_LINKS.map((label) => (
              <li key={label}>
                <a href="#newsletter" className="footer-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us Column */}
        <div className="footer-column">
          <h3 className="footer-heading">Follow Us</h3>
          <p className="footer-social-copy">
            Join our editorial world for seasonal lookbooks and atelier notes.
          </p>
          <div className="footer-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="Follow VÉNORA on Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="Follow VÉNORA on Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="Follow VÉNORA on Pinterest"
            >
              <PinterestIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 VÉNORA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
