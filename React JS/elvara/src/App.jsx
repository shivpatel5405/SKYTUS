import { useState, useEffect, useCallback, useRef } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductGrid from './components/ProductGrid';
import CollectionBanner from './components/CollectionBanner';
import BrandStory from './components/BrandStory';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import { useWishlist } from './hooks/useWishlist';

function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [bagItems, setBagItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const {
    wishlistIds,
    wishlistCount,
    toggleWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const isLocked = isBagOpen || isWishlistOpen || isMobileMenuOpen;
    document.body.classList.toggle('no-scroll', isLocked);
    return () => document.body.classList.remove('no-scroll');
  }, [isBagOpen, isWishlistOpen, isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsBagOpen(false);
        setIsWishlistOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Derived filtered products using Array.filter()
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const wishlistProducts = PRODUCTS.filter((product) =>
    wishlistIds.includes(product.id)
  );

  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategory = useCallback(
    (category) => {
      setActiveCategory(category);
      setActiveNav(category === 'Men' ? 'men' : category === 'Women' ? 'women' : 'shop');
      scrollToSection('collection');
    },
    [scrollToSection]
  );

  const handleNavClick = useCallback(
    (item) => {
      setActiveNav(item.id);
      if (item.filterCategory) {
        setActiveCategory(item.filterCategory);
      }
      const targetId = item.href.replace('#', '');
      scrollToSection(targetId);
    },
    [scrollToSection]
  );

  const handleAddToBag = useCallback(
    (product) => {
      setBagItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
      showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((productId, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveFromBag = useCallback((productId) => {
    setBagItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
    showToast('Shopping bag cleared');
  }, [showToast]);

  const handleToggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((item) => item.id === productId);
      const alreadySaved = isWishlisted(productId);
      toggleWishlist(productId);
      if (product) {
        showToast(
          alreadySaved
            ? `Removed ${product.name} from wishlist`
            : `Saved ${product.name} to wishlist`
        );
      }
    },
    [isWishlisted, toggleWishlist, showToast]
  );

  const handleMoveToBag = useCallback(
    (product) => {
      handleAddToBag(product);
      removeFromWishlist(product.id);
    },
    [handleAddToBag, removeFromWishlist]
  );

  const handleResetFilters = useCallback(() => {
    setActiveCategory('All');
    setSearchQuery('');
  }, []);

  return (
    <div className="app-shell">
      <AnnouncementBar
        isVisible={showAnnouncement}
        onClose={() => setShowAnnouncement(false)}
      />

      <Header
        isScrolled={isScrolled}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          if (value.trim() && activeCategory !== 'All') {
            setActiveCategory('All');
          }
        }}
        isSearchOpen={isSearchOpen}
        onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
        onClearSearch={() => setSearchQuery('')}
        wishlistCount={wishlistCount}
        onOpenWishlist={() => {
          setIsBagOpen(false);
          setIsSearchOpen(false);
          setIsWishlistOpen(true);
        }}
        bagCount={bagCount}
        onOpenBag={() => {
          setIsWishlistOpen(false);
          setIsSearchOpen(false);
          setIsBagOpen(true);
        }}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        resultCount={filteredProducts.length}
      />

      <main>
        <Hero onExploreClick={() => scrollToSection('collection')} />

        <CategorySection onSelectCategory={handleSelectCategory} />

        <ProductGrid
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onResetFilters={handleResetFilters}
          isWishlisted={isWishlisted}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />

        <CollectionBanner
          onExploreEdit={() => handleSelectCategory('All')}
        />

        <BrandStory onDiscoverClick={() => scrollToSection('newsletter')} />

        <Newsletter />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        bagItems={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromBag}
        onClearBag={handleClearBag}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={removeFromWishlist}
        onMoveToBag={handleMoveToBag}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
