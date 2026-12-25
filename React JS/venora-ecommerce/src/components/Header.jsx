import { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home', category: null },
  { label: 'New Arrivals', href: '#products', category: 'All' },
  { label: 'Women', href: '#products', category: 'Women' },
  { label: 'Men', href: '#products', category: 'Men' },
  { label: 'Accessories', href: '#products', category: 'Accessories' },
];

function Header({
  cartCount = 0,
  wishlistCount = 0,
  searchQuery = '',
  onSearchChange,
  onSelectCategory,
  onOpenCart,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleNavClick = (category) => {
    if (category && onSelectCategory) {
      onSelectCategory(category);
    }
    setIsMobileMenuOpen(false);
  };

  const handleSearchToggle = () => {
    setIsSearchOpen((prev) => {
      if (prev && onSearchChange) {
        onSearchChange('');
      }
      return !prev;
    });
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>

        {/* Brand Logo */}
        <a href="#home" className="brand-logo" onClick={() => handleNavClick(null)}>
          VÉNORA
        </a>

        {/* Desktop Horizontal Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="nav-link"
                  onClick={() => handleNavClick(item.category)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Utility Icons */}
        <div className="header-actions">
          <button
            type="button"
            className={`icon-btn ${isSearchOpen ? 'is-active' : ''}`}
            aria-label="Toggle product search"
            aria-expanded={isSearchOpen}
            onClick={handleSearchToggle}
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <a
            href="#products"
            className="icon-btn"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <Heart size={19} strokeWidth={1.5} />
            {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
          </a>

          <button
            type="button"
            className="icon-btn bag-btn"
            aria-label={`Shopping bag (${cartCount} items)`}
            onClick={onOpenCart}
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span className="icon-badge">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="header-search-bar">
          <div className="container header-search-inner">
            <Search size={17} strokeWidth={1.5} className="header-search-icon" />
            <input
              type="search"
              className="header-search-input"
              placeholder="Search luxury pieces by name..."
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                className="header-search-clear"
                onClick={() => onSearchChange && onSearchChange('')}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              aria-label="Close search"
              onClick={handleSearchToggle}
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => handleNavClick(item.category)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;
