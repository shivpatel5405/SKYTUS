import { FOOTER_NAV, FOOTER_CARE, FOOTER_SOCIAL } from '../data/products';

function Footer({ onSelectCategory }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">ÉLVARA</div>
            <p className="footer-tagline">
              The Art of Understated Luxury.
              <br />
              Timeless Style. Refined Living.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  {item.filterCategory ? (
                    <button
                      type="button"
                      className="footer-link"
                      onClick={() => onSelectCategory(item.filterCategory)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a href={item.href} className="footer-link">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Customer Care</h3>
            <ul className="footer-links">
              {FOOTER_CARE.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Social</h3>
            <ul className="footer-links">
              {FOOTER_SOCIAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="footer-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} ÉLVARA. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#our-story">Privacy Policy</a>
            <a href="#our-story">Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
