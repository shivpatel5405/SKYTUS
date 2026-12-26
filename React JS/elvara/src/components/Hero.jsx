import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES, BRAND_VALUES } from '../data/products';

function Hero({ onExploreClick }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <>
      <section id="home" className="hero" aria-label="Featured seasonal campaign">
        <div className="hero-media">
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              className={`hero-image${index === activeSlide ? ' is-active' : ''}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              aria-hidden={index !== activeSlide}
            />
          ))}
          <div className="hero-scrim" aria-hidden="true" />
        </div>

        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-eyebrow">{currentSlide.eyebrow}</span>
            <h1 className="hero-title">Elegance is timeless.</h1>
            <p className="hero-subtitle">
              Discover a more refined approach to everyday dressing.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-light"
                onClick={onExploreClick}
              >
                Explore Collection
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <a href="#our-story" className="btn btn-outline-light">
                Our Philosophy
              </a>
            </div>
          </div>

          <div
            className="hero-indicators"
            role="tablist"
            aria-label="Hero campaign slides"
          >
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === activeSlide}
                aria-label={`View slide ${index + 1}: ${slide.eyebrow}`}
                className={`hero-indicator${index === activeSlide ? ' is-active' : ''}`}
                onClick={() => setActiveSlide(index)}
              >
                <span className="hero-indicator-line" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="values-strip" aria-label="Brand assurances">
        <div className="container">
          <ul className="values-grid">
            {BRAND_VALUES.map((value) => (
              <li key={value} className="value-item">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Hero;
