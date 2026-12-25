import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import promoImage from '../assets/images/promo-banner.jpg';
import './PromotionalBanner.css';

const PROMO_IMAGE = promoImage;

function PromotionalBanner() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="promo-banner" aria-label="Seasonal Editorial">
      {!imageError ? (
        <img
          src={PROMO_IMAGE}
          alt="VÉNORA minimalist editorial campaign"
          className="promo-bg-image"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="promo-fallback-bg" aria-hidden="true" />
      )}

      <div className="promo-overlay" aria-hidden="true" />

      <div className="container promo-content">
        <span className="promo-eyebrow">Timeless Craft</span>
        <h2 className="promo-title">Less, But Extraordinary.</h2>
        <p className="promo-description">
          Discover the beauty of simplicity with pieces designed to last beyond seasons.
        </p>
        <a href="#products" className="btn btn-light-outline">
          Explore The Collection
          <ArrowRight size={15} strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}

export default PromotionalBanner;
