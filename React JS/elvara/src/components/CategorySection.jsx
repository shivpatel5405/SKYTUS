import CategoryCard from './CategoryCard';
import { CATEGORIES } from '../data/products';

function CategorySection({ onSelectCategory }) {
  return (
    <section
      id="categories"
      className="section category-section"
      aria-labelledby="categories-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Curated Wardrobe</span>
          <h2 id="categories-heading" className="section-heading">
            Discover Your Style
          </h2>
          <p className="section-description">
            Thoughtfully curated collections for every expression of elegance.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => (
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
