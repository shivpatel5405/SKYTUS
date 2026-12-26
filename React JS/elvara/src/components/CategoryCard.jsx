import { ArrowRight } from 'lucide-react';

function CategoryCard({ category, onSelectCategory }) {
  return (
    <button
      type="button"
      className="category-card"
      onClick={() => onSelectCategory(category.filterValue)}
      aria-label={`Explore ${category.title}`}
    >
      <div className="category-media">
        <img
          src={category.image}
          alt={category.alt}
          className="category-image"
          loading="lazy"
        />
      </div>
      <div className="category-body">
        <h3 className="category-title">{category.title}</h3>
        <span className="category-explore">
          Explore
          <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

export default CategoryCard;
