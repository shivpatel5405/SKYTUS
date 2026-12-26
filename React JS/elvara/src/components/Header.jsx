import { useEffect, useRef } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { NAV_LINKS } from '../data/products';

function Header({
  isScrolled,
  activeNav,
  onNavClick,
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  onClearSearch,
  wishlistCount,
  onOpenWishlist,
  bagCount,
  onOpenBag,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  resultCount,
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Left: Mobile Menu Toggle + Brand Wordmark */}
          <div className="header-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={onToggleMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
            <a
              href="#home"
              className="brand-wordmark"
              onClick={(e) => {
                e.preventDefault();
                onNavClick(NAV_LINKS[0]);
              }}
              aria-label="ÉLVARA Home"
            >
              ÉLVARA
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="primary-nav" aria-label="Primary navigation">
            <ul className="nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link${activeNav === item.id ? ' is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(item);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Utility Actions */}
          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleSearch}
              aria-label={isSearchOpen ? 'Close search' : 'Search collection'}
              aria-expanded={isSearchOpen}
            >
              {isSearchOpen ? (
                <X size={18} strokeWidth={1.5} />
              ) : (
                <Search size={18} strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} items)`}
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="icon-badge" aria-hidden="true">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="icon-badge" aria-hidden="true">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Dropdown Bar */}
        {isSearchOpen && (
          <div className="search-panel" role="search" aria-label="Search products">
            <div className="container">
              <div className="search-panel-inner">
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="elvara-search-input" className="sr-only">
                  Search ÉLVARA collection
                </label>
                <input
                  ref={searchInputRef}
                  id="elvara-search-input"
                  type="search"
                  className="search-input"
                  placeholder="Search coats, blazers, totes, footwear..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={onClearSearch}
                    aria-label="Clear search query"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                )}
              </div>
              <div className="search-meta">
                <span>
                  {searchQuery
                    ? `${resultCount} ${resultCount === 1 ? 'piece' : 'pieces'} matching "${searchQuery}"`
                    : 'Type to filter our curated collection instantly.'}
                </span>
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-link"
                    onClick={() => {
                      const el = document.getElementById('collection');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      onToggleSearch();
                    }}
                  >
                    View Results
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <>
          <div
            className="backdrop-overlay"
            onClick={onCloseMobileMenu}
            aria-hidden="true"
          />
          <aside
            id="mobile-navigation"
            className="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-nav-top">
              <span className="brand-wordmark">ÉLVARA</span>
              <button
                type="button"
                className="icon-btn"
                onClick={onCloseMobileMenu}
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile menu">
              <ul className="mobile-nav-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="mobile-nav-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavClick(item);
                        onCloseMobileMenu();
                      }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={18} strokeWidth={1.25} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-nav-footer">
              <p>The Art of Understated Luxury</p>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Header;
