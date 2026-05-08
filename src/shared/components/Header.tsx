import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useAppDispatch, useAppSelector, toggleSearch, toggleMobileMenu, selectCartCount, selectWishlistCount } from '@/core/store';
import { SearchOverlay } from '@/shared/components/SearchOverlay';
import { MobileMenu } from '@/shared/components/MobileMenu';

// ─── Mock Categories ─────────────────────────────────────────────────────────

interface CategoryChild {
  id: string;
  name: string;
  slug: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  children: CategoryChild[];
}

const CATEGORIES: Category[] = [
  {
    id: 'women',
    name: 'Women',
    slug: 'women',
    children: [
      { id: 'w-dresses', name: 'Dresses', slug: 'women-dresses' },
      { id: 'w-tops', name: 'Tops & Blouses', slug: 'women-tops' },
      { id: 'w-jeans', name: 'Jeans & Trousers', slug: 'women-jeans' },
      { id: 'w-skirts', name: 'Skirts', slug: 'women-skirts' },
      { id: 'w-jackets', name: 'Jackets & Coats', slug: 'women-jackets' },
      { id: 'w-activewear', name: 'Activewear', slug: 'women-activewear' },
    ],
  },
  {
    id: 'men',
    name: 'Men',
    slug: 'men',
    children: [
      { id: 'm-shirts', name: 'Shirts', slug: 'men-shirts' },
      { id: 'm-tshirts', name: 'T-Shirts & Polos', slug: 'men-tshirts' },
      { id: 'm-jeans', name: 'Jeans & Trousers', slug: 'men-jeans' },
      { id: 'm-suits', name: 'Suits & Blazers', slug: 'men-suits' },
      { id: 'm-jackets', name: 'Jackets & Coats', slug: 'men-jackets' },
      { id: 'm-activewear', name: 'Activewear', slug: 'men-activewear' },
    ],
  },
  {
    id: 'kids',
    name: 'Kids',
    slug: 'kids',
    children: [
      { id: 'k-boys', name: 'Boys', slug: 'kids-boys' },
      { id: 'k-girls', name: 'Girls', slug: 'kids-girls' },
      { id: 'k-baby', name: 'Baby & Toddler', slug: 'kids-baby' },
      { id: 'k-shoes', name: 'Shoes', slug: 'kids-shoes' },
      { id: 'k-accessories', name: 'Accessories', slug: 'kids-accessories' },
    ],
  },
  {
    id: 'home-living',
    name: 'Home & Living',
    slug: 'home-living',
    children: [
      { id: 'hl-bedding', name: 'Bedding', slug: 'home-bedding' },
      { id: 'hl-bath', name: 'Bath', slug: 'home-bath' },
      { id: 'hl-decor', name: 'Decor', slug: 'home-decor' },
      { id: 'hl-kitchen', name: 'Kitchen', slug: 'home-kitchen' },
      { id: 'hl-lighting', name: 'Lighting', slug: 'home-lighting' },
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty',
    slug: 'beauty',
    children: [
      { id: 'b-skincare', name: 'Skincare', slug: 'beauty-skincare' },
      { id: 'b-makeup', name: 'Makeup', slug: 'beauty-makeup' },
      { id: 'b-haircare', name: 'Haircare', slug: 'beauty-haircare' },
      { id: 'b-fragrance', name: 'Fragrance', slug: 'beauty-fragrance' },
      { id: 'b-tools', name: 'Tools & Brushes', slug: 'beauty-tools' },
    ],
  },
];

// ─── Mega Menu Animation Variants ────────────────────────────────────────────

const megaMenuVariants = {
  hidden: { opacity: 0, y: -8, scaleY: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -8,
    scaleY: 0.96,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

// ─── Header Component ────────────────────────────────────────────────────────

export function Header() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const megaMenuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Scroll listener ──────────────────────────────────────────────────────

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // ── Mega menu hover handlers with delay ──────────────────────────────────

  const handleCategoryEnter = useCallback((categoryId: string) => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
      megaMenuTimeoutRef.current = null;
    }
    setActiveMegaMenu(categoryId);
  }, []);

  const handleCategoryLeave = useCallback(() => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (megaMenuTimeoutRef.current) {
        clearTimeout(megaMenuTimeoutRef.current);
      }
    };
  }, []);

  // ── Action handlers ──────────────────────────────────────────────────────

  const handleSearchToggle = useCallback(() => {
    dispatch(toggleSearch());
  }, [dispatch]);

  const handleMobileMenuToggle = useCallback(() => {
    dispatch(toggleMobileMenu());
  }, [dispatch]);

  // ── Active category data ─────────────────────────────────────────────────

  const activeCategory = CATEGORIES.find((c) => c.id === activeMegaMenu);

  return (
    <>
      <header
        className={`fixed-top d-flex align-items-center ${
          scrolled ? 'bg-white bg-opacity-75 shadow-sm' : 'bg-transparent'
        }`}
        style={{
          height: '60px',
          zIndex: 1050,
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease',
        }}
        role="banner"
      >
        <div className="container-fluid px-3 px-lg-4 d-flex align-items-center justify-content-between h-100">
          {/* ── Left: Logo + Mobile Hamburger ─────────────────────────── */}
          <div className="d-flex align-items-center gap-3">
            {/* Mobile hamburger */}
            <button
              type="button"
              className="btn btn-link text-dark p-0 d-md-none border-0"
              onClick={handleMobileMenuToggle}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="text-decoration-none text-dark d-flex align-items-center"
              aria-label="EComm home"
            >
              <span
                className="fw-bold fs-4 lh-1"
                style={{ letterSpacing: '-0.5px' }}
              >
                EComm
              </span>
            </Link>
          </div>

          {/* ── Center: Desktop Category Navigation ───────────────────── */}
          <nav
            className="d-none d-md-flex align-items-center h-100"
            aria-label="Main categories"
          >
            <ul className="nav h-100 gap-1 mb-0">
              {CATEGORIES.map((category) => (
                <li
                  key={category.id}
                  className="nav-item h-100 d-flex align-items-center position-relative"
                  onMouseEnter={() => handleCategoryEnter(category.id)}
                  onMouseLeave={handleCategoryLeave}
                >
                  <Link
                    to={`/category/${category.slug}`}
                    className={`nav-link px-3 py-2 fw-medium text-dark position-relative ${
                      activeMegaMenu === category.id ? 'active' : ''
                    }`}
                    style={{ fontSize: '0.875rem', whiteSpace: 'nowrap' }}
                    aria-haspopup="true"
                    aria-expanded={activeMegaMenu === category.id}
                  >
                    {category.name}
                    {/* Active indicator */}
                    {activeMegaMenu === category.id && (
                      <motion.span
                        className="position-absolute bottom-0 start-50 translate-middle-x bg-dark rounded-top"
                        style={{ height: '2px', width: '60%' }}
                        layoutId="nav-indicator"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Right: Action Icons ───────────────────────────────────── */}
          <div className="d-flex align-items-center gap-2 gap-md-3">
            {/* Search */}
            <button
              type="button"
              className="btn btn-link text-dark p-1 border-0 position-relative"
              onClick={handleSearchToggle}
              aria-label="Search products"
            >
              <Search size={20} aria-hidden="true" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="btn btn-link text-dark p-1 border-0 position-relative text-decoration-none d-none d-sm-flex"
              aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount.toString()} items` : ''}`}
            >
              <Heart size={20} aria-hidden="true" />
              {wishlistCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.625rem', minWidth: '18px' }}
                >
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                  <span className="visually-hidden">items in wishlist</span>
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="btn btn-link text-dark p-1 border-0 position-relative text-decoration-none"
              aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount.toString()} items` : ''}`}
            >
              <ShoppingCart size={20} aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                  style={{ fontSize: '0.625rem', minWidth: '18px' }}
                >
                  {cartCount > 99 ? '99+' : cartCount}
                  <span className="visually-hidden">items in cart</span>
                </span>
              )}
            </Link>

            {/* Login - desktop only */}
            <Link
              to="/login"
              className="btn btn-outline-dark btn-sm d-none d-md-inline-flex align-items-center gap-1"
              style={{ fontSize: '0.8125rem' }}
            >
              <User size={16} aria-hidden="true" />
              <span>Login</span>
            </Link>
          </div>
        </div>

        {/* ── Mega Menu Dropdown ────────────────────────────────────────── */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div
              key={activeCategory.id}
              className="position-absolute start-0 end-0 bg-white shadow-lg border-top"
              style={{ top: '60px', transformOrigin: 'top center', zIndex: 1049 }}
              variants={megaMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onMouseEnter={() => handleCategoryEnter(activeCategory.id)}
              onMouseLeave={handleCategoryLeave}
              role="menu"
              aria-label={`${activeCategory.name} subcategories`}
            >
              <div className="container-fluid px-3 px-lg-4 py-4">
                <div className="row">
                  {/* Category children */}
                  <div className="col-12 col-lg-8">
                    <h6 className="text-uppercase text-muted fw-semibold mb-3 small">
                      {activeCategory.name}
                    </h6>
                    <div className="row row-cols-2 row-cols-md-3 g-2">
                      {activeCategory.children.map((child) => (
                        <div key={child.id} className="col" role="none">
                          <Link
                            to={`/category/${child.slug}`}
                            className="d-block text-decoration-none text-body py-1 px-2 rounded"
                            style={{ fontSize: '0.875rem' }}
                            role="menuitem"
                            onClick={() => setActiveMegaMenu(null)}
                          >
                            {child.name}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Promo area */}
                  <div className="col-12 col-lg-4 d-none d-lg-block">
                    <div
                      className="rounded-3 bg-light d-flex align-items-center justify-content-center h-100"
                      style={{ minHeight: '120px' }}
                    >
                      <div className="text-center p-3">
                        <p className="fw-semibold mb-1">New Arrivals</p>
                        <p className="text-muted small mb-2">
                          Explore the latest in {activeCategory.name}
                        </p>
                        <Link
                          to={`/category/${activeCategory.slug}?sort=newest`}
                          className="btn btn-dark btn-sm"
                          onClick={() => setActiveMegaMenu(null)}
                        >
                          Shop Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Spacer to offset fixed header ──────────────────────────────── */}
      <div style={{ height: '60px' }} aria-hidden="true" />

      {/* ── Overlays ───────────────────────────────────────────────────── */}
      <SearchOverlay />
      <MobileMenu categories={CATEGORIES} />
    </>
  );
}
