import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector, toggleSearch, setSearchQuery } from '@/core/store';
import { useDebounce } from '@/shared/hooks';
import { isValidSearchQuery } from '@/core/utils';

// ─── Popular Searches (mock) ─────────────────────────────────────────────────

const POPULAR_SEARCHES = [
  'Summer dresses',
  'Running shoes',
  'Denim jackets',
  'Skincare sets',
  'Linen shirts',
  'Kids activewear',
];

// ─── Animation Variants ──────────────────────────────────────────────────────

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: 'easeOut', delay: 0.05 },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

// ─── SearchOverlay Component ─────────────────────────────────────────────────

export function SearchOverlay() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const searchOpen = useAppSelector((state) => state.ui.searchOpen);

  const [localQuery, setLocalQuery] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebounce(localQuery, 300);

  // ── Sync debounced query to Redux ────────────────────────────────────────

  useEffect(() => {
    if (debouncedQuery && isValidSearchQuery(debouncedQuery)) {
      dispatch(setSearchQuery(debouncedQuery));
    }
  }, [debouncedQuery, dispatch]);

  // ── Focus input when overlay opens ───────────────────────────────────────

  useEffect(() => {
    if (searchOpen) {
      // Small delay to allow animation to start
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  // ── Lock body scroll when open ───────────────────────────────────────────

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen]);

  // ── Escape key handler ───────────────────────────────────────────────────

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) {
        dispatch(toggleSearch());
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, dispatch]);

  // ── Input change handler with validation ─────────────────────────────────

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;

      if (value.length > 200) {
        setValidationError('Search query must be 200 characters or less.');
        return;
      }

      if (value && !isValidSearchQuery(value)) {
        setValidationError('Search query contains invalid characters.');
        setLocalQuery(value);
        return;
      }

      setValidationError(null);
      setLocalQuery(value);
    },
    [],
  );

  // ── Submit handler ───────────────────────────────────────────────────────

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      const trimmed = localQuery.trim();
      if (!trimmed) return;

      if (!isValidSearchQuery(trimmed)) {
        setValidationError('Please enter a valid search query.');
        return;
      }

      dispatch(setSearchQuery(trimmed));
      dispatch(toggleSearch());
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    },
    [localQuery, dispatch, navigate],
  );

  // ── Suggestion click handler ─────────────────────────────────────────────

  const handleSuggestionClick = useCallback(
    (suggestion: string) => {
      setLocalQuery(suggestion);
      dispatch(setSearchQuery(suggestion));
      dispatch(toggleSearch());
      navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    },
    [dispatch, navigate],
  );

  // ── Close handler ────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    dispatch(toggleSearch());
    setLocalQuery('');
    setValidationError(null);
  }, [dispatch]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{
            zIndex: 1060,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          {/* Backdrop */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Content */}
          <motion.div
            className="position-relative"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="bg-white shadow-lg">
              <div className="container py-4 py-md-5">
                {/* Close button */}
                <div className="d-flex justify-content-end mb-3">
                  <button
                    type="button"
                    className="btn btn-link text-dark p-1 border-0"
                    onClick={handleClose}
                    aria-label="Close search"
                  >
                    <X size={24} aria-hidden="true" />
                  </button>
                </div>

                {/* Search form */}
                <form onSubmit={handleSubmit} role="search" className="mb-4">
                  <div className="position-relative">
                    <Search
                      size={22}
                      className="position-absolute top-50 translate-middle-y text-muted"
                      style={{ left: '16px' }}
                      aria-hidden="true"
                    />
                    <input
                      ref={inputRef}
                      type="search"
                      className={`form-control form-control-lg border-0 border-bottom rounded-0 ps-5 ${
                        validationError ? 'border-danger' : ''
                      }`}
                      placeholder="Search for products, brands, and more..."
                      value={localQuery}
                      onChange={handleInputChange}
                      maxLength={200}
                      autoComplete="off"
                      aria-label="Search products"
                      aria-invalid={validationError ? 'true' : 'false'}
                      aria-describedby={validationError ? 'search-error' : undefined}
                      style={{ fontSize: '1.125rem' }}
                    />
                  </div>

                  {/* Validation error */}
                  {validationError && (
                    <div
                      id="search-error"
                      className="d-flex align-items-center gap-2 mt-2 text-danger small"
                      role="alert"
                    >
                      <AlertCircle size={16} aria-hidden="true" />
                      <span>{validationError}</span>
                    </div>
                  )}
                </form>

                {/* Popular searches / suggestions */}
                <div>
                  <h6 className="text-uppercase text-muted fw-semibold small mb-3">
                    {localQuery.trim() ? 'Suggestions' : 'Popular Searches'}
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {(localQuery.trim()
                      ? POPULAR_SEARCHES.filter((s) =>
                          s.toLowerCase().includes(localQuery.toLowerCase()),
                        )
                      : POPULAR_SEARCHES
                    ).map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        className="btn btn-outline-secondary btn-sm rounded-pill"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                    {localQuery.trim() &&
                      POPULAR_SEARCHES.filter((s) =>
                        s.toLowerCase().includes(localQuery.toLowerCase()),
                      ).length === 0 && (
                        <p className="text-muted small mb-0">
                          No suggestions found. Press Enter to search.
                        </p>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
