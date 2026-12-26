import { ArrowRight } from 'lucide-react';
import { STORY_MEDIA } from '../data/products';

function BrandStory({ onDiscoverClick }) {
  return (
    <section
      id="our-story"
      className="section brand-story"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-grid">
          <div className="story-media">
            <img
              src={STORY_MEDIA.image}
              alt={STORY_MEDIA.alt}
              className="story-image"
              loading="lazy"
            />
          </div>

          <div className="story-content">
            <span className="eyebrow">Our Story</span>
            <h2 id="story-heading" className="story-title">
              Beyond Fashion. A Way of Living.
            </h2>
            <p className="story-text">
              At ÉLVARA, we believe that true style exists beyond trends. Our
              collections celebrate thoughtful design, timeless silhouettes and
              the beauty of simplicity. Every piece is selected to bring
              effortless elegance into everyday life.
            </p>
            <blockquote className="story-quote">
              “True luxury does not demand attention. It earns appreciation
              through simplicity, quality, craftsmanship and timeless design.”
            </blockquote>

            <div className="story-pillars" aria-label="Brand pillars">
              <div>
                <div className="story-pillar-value">100%</div>
                <div className="story-pillar-label">Natural Fibers</div>
              </div>
              <div>
                <div className="story-pillar-value">Small</div>
                <div className="story-pillar-label">Batch Runs</div>
              </div>
              <div>
                <div className="story-pillar-value">Timeless</div>
                <div className="story-pillar-label">Silhouettes</div>
              </div>
            </div>

            <button
              type="button"
              className="link-editorial"
              onClick={onDiscoverClick}
            >
              Discover Our Story
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
