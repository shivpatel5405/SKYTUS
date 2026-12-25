import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/images/hero.jpg';
import './Hero.css';

const HERO_IMAGE = heroImage;

function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="hero-section" id="home" aria-label="Featured Collection">
      {!imageError ? (
        <img
          src={HERO_IMAGE}
          alt="VÉNORA luxury minimalist fashion editorial"
          className="hero-bg-image"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="hero-fallback-bg" aria-hidden="true" />
      )}

      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-text-box">
          <span className="hero-eyebrow">THE NEW COLLECTION</span>
          <h1 className="hero-title">Elegance Is An Attitude.</h1>
          <p className="hero-description">
            Discover timeless essentials and thoughtfully curated pieces designed to bring
            effortless elegance into everyday life.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn hero-btn-primary">
              Explore Collection
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a href="#brand-story" className="btn btn-light-outline">
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
