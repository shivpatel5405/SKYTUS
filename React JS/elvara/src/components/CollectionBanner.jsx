import { ArrowRight } from 'lucide-react';
import { BANNER_MEDIA } from '../data/products';

function CollectionBanner({ onExploreEdit }) {
  return (
    <section
      id="featured-edit"
      className="collection-banner"
      aria-labelledby="featured-edit-heading"
    >
      <img
        src={BANNER_MEDIA.image}
        alt={BANNER_MEDIA.alt}
        className="banner-image"
        loading="lazy"
      />
      <div className="banner-scrim" aria-hidden="true" />

      <div className="container">
        <div className="banner-content">
          <span className="banner-eyebrow">Editorial Campaign</span>
          <h2 id="featured-edit-heading" className="banner-title">
            Less, But Better.
          </h2>
          <p className="banner-text">
            Discover timeless essentials designed to transcend seasons.
          </p>
          <button
            type="button"
            className="btn btn-light"
            onClick={onExploreEdit}
          >
            Explore the Edit
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default CollectionBanner;
