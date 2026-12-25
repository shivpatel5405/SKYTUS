import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import storyImage from '../assets/images/brand-story.jpg';
import './BrandStory.css';

const STORY_IMAGE = storyImage;

function BrandStory() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="section brand-story-section" id="brand-story">
      <div className="container brand-story-grid">
        <div className="brand-story-media">
          {!imageError ? (
            <img
              src={STORY_IMAGE}
              alt="Inside the VÉNORA atelier"
              className="brand-story-image"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="brand-story-fallback" aria-hidden="true">
              <span>VÉNORA ATELIER</span>
            </div>
          )}
        </div>

        <div className="brand-story-content">
          <span className="eyebrow">Our Philosophy</span>
          <h2 className="brand-story-title">The Art of Simplicity.</h2>
          <p className="brand-story-text">
            At VÉNORA, we believe true elegance lies in simplicity. Our collections
            bring together timeless design, thoughtful details, and effortless
            sophistication to create pieces that become part of your everyday story.
          </p>
          <a href="#newsletter" className="btn btn-outline">
            Discover Our Story
            <ArrowRight size={15} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
