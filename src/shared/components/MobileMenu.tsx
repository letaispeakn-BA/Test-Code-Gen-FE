import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp, Heart, ShoppingCart, LogIn } from 'lucide-react';
import { useAppDispatch, useAppSelector, toggleMobileMenu, selectCartCount, selectWishlistCount } from '@/core/store';

// ─── Types ───────────────────────────────────────────────────────────────────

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

interface MobileMenuProps {
  categories: Category[];
}

// ─── Animation Variants ──────────────────────────────────────────────────────

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, delay: 0.1 },
  },
};

const panelVariants = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { type: 'tween', duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    x: '-100%',
    transition: { type: 'tween', duration: 0.25, ease: 'easeIn' },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 * i + 0.15, duration: 0.2 },
  }),
};

// ─── MobileMenu Component ────────────────────────────────────────────────────

export function MobileMenu({ categories }: MobileMenuProps) {
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);

  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // ── Lock body scroll when open ───────────────────────────────────────────

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // ── Escape key handler ───────────────────────────────────────────────────

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        dispatch(toggleMobileMenu());
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, dispatch]);

  // ── Reset expanded state when menu closes ────────────────────────────────

  useEffect(() => {
    if (!mobileMenuOpen) {
      setExpandedCategory(null);
    }
  }, [mobileMenuOpen]);

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    dispatch(toggleMobileMenu());
  }, [dispatch]);

  const handleToggleCategory = useCallback((categoryId: string) => {
    setExpandedCategory((prev) => (prev === categoryId ? null : categoryId));
  }, []);

  const handleLinkClick = useCallback(() => {
    dispatch(toggleMobileMenu());
  }, [dispatch]);

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ zIndex: 1055 }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Backdrop */}
          <motion.div
            className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            className="position-absolute top-0 start-0 h-100 bg-white d-flex flex-column"
            style={{ width: '85%', maxWidth: '360px' }}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* ── Header ──────────────────────────────────────────────── */}
            <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
              <Link
                to="/"
                className="text-decoration-none text-dark"
                onClick={handleLinkClick}
                aria-label="EComm home"
              >
                <span
                  className="fw-bold fs-5 lh-1"
                  style={{ letterSpacing: '-0.5px' }}
                >
                  EComm
                </span>
              </Link>
              <button
                type="button"
                className="btn btn-link text-dark p-1 border-0"
                onClick={handleClose}
                aria-label="Close menu"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            {/* ── Categories (scrollable) ─────────────────────────────── */}
            <nav
              className="flex-grow-1 overflow-auto"
              aria-label="Mobile categories"
            >
              <ul className="list-unstyled mb-0">
                {categories.map((category, index) => (
                  <motion.li
                    key={category.id}
                    className="border-bottom"
                    variants={listItemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                  >
                    {/* Category header */}
                    <div className="d-flex align-items-center">
                      <Link
                        to={`/category/${category.slug}`}
                        className="flex-grow-1 text-decoration-none text-dark fw-medium py-3 ps-3"
                        style={{ fontSize: '0.9375rem' }}
                        onClick={handleLinkClick}
                      >
                        {category.name}
                      </Link>
                      {category.children.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-link text-muted p-3 border-0"
                          onClick={() => handleToggleCategory(category.id)}
                          aria-expanded={expandedCategory === category.id}
                          aria-controls={`mobile-sub-${category.id}`}
                          aria-label={`${expandedCategory === category.id ? 'Collapse' : 'Expand'} ${category.name} subcategories`}
                        >
                          {expandedCategory === category.id ? (
                            <ChevronUp size={18} aria-hidden="true" />
                          ) : (
                            <ChevronDown size={18} aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Subcategories accordion */}
                    <AnimatePresence>
                      {expandedCategory === category.id && (
                        <motion.ul
                          id={`mobile-sub-${category.id}`}
                          className="list-unstyled bg-light"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: { duration: 0.25, ease: 'easeOut' },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: { duration: 0.2, ease: 'easeIn' },
                          }}
                          style={{ overflow: 'hidden' }}
                          role="group"
                          aria-label={`${category.name} subcategories`}
                        >
                          {category.children.map((child) => (
                            <li key={child.id}>
                              <Link
                                to={`/category/${child.slug}`}
                                className="d-block text-decoration-none text-body py-2 ps-4 pe-3"
                                style={{ fontSize: '0.875rem' }}
                                onClick={handleLinkClick}
                              >
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* ── Footer Actions ──────────────────────────────────────── */}
            <div className="border-top p-3">
              <div className="d-flex flex-column gap-2">
                <Link
                  to="/login"
                  className="btn btn-dark d-flex align-items-center justify-content-center gap-2"
                  onClick={handleLinkClick}
                >
                  <LogIn size={18} aria-hidden="true" />
                  <span>Login / Register</span>
                </Link>

                <div className="d-flex gap-2">
                  <Link
                    to="/wishlist"
                    className="btn btn-outline-dark flex-fill d-flex align-items-center justify-content-center gap-2"
                    onClick={handleLinkClick}
                    aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount.toString()} items` : ''}`}
                  >
                    <Heart size={18} aria-hidden="true" />
                    <span>Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="badge rounded-pill bg-danger">
                        {wishlistCount > 99 ? '99+' : wishlistCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/cart"
                    className="btn btn-outline-dark flex-fill d-flex align-items-center justify-content-center gap-2"
                    onClick={handleLinkClick}
                    aria-label={`Cart${cartCount > 0 ? `, ${cartCount.toString()} items` : ''}`}
                  >
                    <ShoppingCart size={18} aria-hidden="true" />
                    <span>Cart</span>
                    {cartCount > 0 && (
                      <span className="badge rounded-pill bg-dark">
                        {cartCount > 99 ? '99+' : cartCount}
                      </span>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
