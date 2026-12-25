import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';
import './CategorySection.css';

function CategoryCard({ category, onSelectCategory }) {
  const [imgError, setImgError] = useState(false);

  const handleExplore = () => {
    if (onSelectCategory) {
      onSelectCategory(category.title);
    }
    const productsEl = document.getElementById('products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <article className="category-card">
      <div className="category-media">
        {!imgError ? (
          <img
            src={category.image}
            alt={`${category.title} fashion collection`}
            className="category-image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="category-fallback" aria-hidden="true">
            <span>{category.title}</span>
          </div>
        )}
        <div className="category-scrim" aria-hidden="true" />
      </div>

      <div className="category-info">
        <h3 className="category-title">{category.title}</h3>
        <p className="category-subtitle">{category.subtitle}</p>
        <button
          type="button"
          className="category-link"
          onClick={handleExplore}
        >
          <span>Explore</span>
          <ArrowRight size={15} strokeWidth={1.5} />
        </button>
      </div>
    </article>
  );
}

function CategorySection({ onSelectCategory }) {
  return (
    <section className="section category-section" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Curated Edits</span>
          <h2>Shop By Category</h2>
          <p>Discover pieces that define your personal style.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelectCategory={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
