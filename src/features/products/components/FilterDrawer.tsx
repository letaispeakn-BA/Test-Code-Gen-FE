import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ChevronDown, ChevronUp } from 'lucide-react';
import {
  useAppDispatch,
  useAppSelector,
  setCategories,
  setBrands,
  setPriceRange,
  setRating,
  setAvailability,
  clearFilters,
  toggleFilterDrawer,
} from '@/core/store';

// ─── Mock filter metadata ───────────────────────────────────────────────────
const FILTER_CATEGORIES = [
  { value: 'dresses', label: 'Dresses', count: 2 },
  { value: 'tops', label: 'Tops', count: 3 },
  { value: 'shirts', label: 'Shirts', count: 1 },
  { value: 'bottoms', label: 'Bottoms', count: 1 },
  { value: 'pants', label: 'Pants', count: 1 },
  { value: 'outerwear', label: 'Outerwear', count: 2 },
  { value: 'footwear', label: 'Footwear', count: 2 },
  { value: 'accessories', label: 'Accessories', count: 2 },
];

const FILTER_BRANDS = [
  { value: 'Luxe Studio', label: 'Luxe Studio', count: 2 },
  { value: 'Classic Co', label: 'Classic Co', count: 3 },
  { value: 'Eco Thread', label: 'Eco Thread', count: 4 },
  { value: 'Urban Edge', label: 'Urban Edge', count: 3 },
  { value: 'Active Wear', label: 'Active Wear', count: 2 },
];

const AVAILABILITY_OPTIONS = [
  { value: 'in_stock', label: 'In Stock' },
  { value: 'low_stock', label: 'Low Stock' },
  { value: 'out_of_stock', label: 'Out of Stock' },
];

const RATING_OPTIONS = [4, 3, 2, 1] as const;

const DRAWER_VARIANTS = {
  hidden: { x: '-100%' },
  visible: { x: 0 },
  exit: { x: '-100%' },
} as const;

const BACKDROP_VARIANTS = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
} as const;

// ─── Collapsible section ────────────────────────────────────────────────────
interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-bottom">
      <button
        type="button"
        className="btn btn-link text-decoration-none text-dark w-100 d-flex justify-content-between align-items-center py-3 px-0 fw-semibold"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        {title}
        {isOpen ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <ChevronDown size={18} aria-hidden="true" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Star rating row ────────────────────────────────────────────────────────
interface RatingRowProps {
  minRating: number;
  isSelected: boolean;
  onSelect: () => void;
}

function RatingRow({ minRating, isSelected, onSelect }: RatingRowProps) {
  return (
    <button
      type="button"
      className={`btn btn-sm w-100 text-start d-flex align-items-center gap-1 mb-1 ${
        isSelected ? 'btn-dark' : 'btn-outline-secondary border-0'
      }`}
      onClick={onSelect}
      aria-label={`${minRating} stars and up`}
      aria-pressed={isSelected}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < minRating ? 'text-warning' : 'text-muted'}
          fill={i < minRating ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      ))}
      <span className="ms-1 small">& Up</span>
    </button>
  );
}

// ─── FilterDrawer ───────────────────────────────────────────────────────────
export function FilterDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.ui.filterDrawerOpen);
  const filters = useAppSelector((s) => s.filters);

  const handleClose = useCallback(() => {
    dispatch(toggleFilterDrawer());
  }, [dispatch]);

  const handleClearAll = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  // ── Checkbox toggle helpers ─────────────────────────────────────────────
  const toggleCategory = useCallback(
    (value: string) => {
      const next = filters.categories.includes(value)
        ? filters.categories.filter((c) => c !== value)
        : [...filters.categories, value];
      dispatch(setCategories(next));
    },
    [dispatch, filters.categories],
  );

  const toggleBrand = useCallback(
    (value: string) => {
      const next = filters.brands.includes(value)
        ? filters.brands.filter((b) => b !== value)
        : [...filters.brands, value];
      dispatch(setBrands(next));
    },
    [dispatch, filters.brands],
  );

  const toggleAvailability = useCallback(
    (value: string) => {
      const next = filters.availability.includes(value)
        ? filters.availability.filter((a) => a !== value)
        : [...filters.availability, value];
      dispatch(setAvailability(next));
    },
    [dispatch, filters.availability],
  );

  const handleMinPrice = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Number(e.target.value) || 0;
      dispatch(setPriceRange([val, filters.priceRange[1]]));
    },
    [dispatch, filters.priceRange],
  );

  const handleMaxPrice = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Number(e.target.value) || 10000;
      dispatch(setPriceRange([filters.priceRange[0], val]));
    },
    [dispatch, filters.priceRange],
  );

  const handleRating = useCallback(
    (value: number) => {
      dispatch(setRating(filters.rating === value ? null : value));
    },
    [dispatch, filters.rating],
  );

  // ── Active filter chips ─────────────────────────────────────────────────
  const activeChips: { label: string; onRemove: () => void }[] = [];

  filters.categories.forEach((c) => {
    const label = FILTER_CATEGORIES.find((o) => o.value === c)?.label ?? c;
    activeChips.push({
      label,
      onRemove: () => toggleCategory(c),
    });
  });

  filters.brands.forEach((b) => {
    activeChips.push({
      label: b,
      onRemove: () => toggleBrand(b),
    });
  });

  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) {
    activeChips.push({
      label: `$${filters.priceRange[0]} – $${filters.priceRange[1]}`,
      onRemove: () => dispatch(setPriceRange([0, 10000])),
    });
  }

  if (filters.rating !== null) {
    activeChips.push({
      label: `${filters.rating}★ & Up`,
      onRemove: () => dispatch(setRating(null)),
    });
  }

  filters.availability.forEach((a) => {
    const label = AVAILABILITY_OPTIONS.find((o) => o.value === a)?.label ?? a;
    activeChips.push({
      label,
      onRemove: () => toggleAvailability(a),
    });
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark d-lg-none"
            style={{ zIndex: 1040, opacity: 0.5 }}
            variants={BACKDROP_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.aside
            className="position-fixed top-0 start-0 h-100 bg-white shadow-lg d-flex flex-column"
            style={{ zIndex: 1050, width: '320px', maxWidth: '85vw' }}
            variants={DRAWER_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'tween', duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
          >
            {/* Header */}
            <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
              <h5 className="mb-0 fw-bold">Filters</h5>
              <button
                type="button"
                className="btn btn-sm btn-light rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '36px', height: '36px' }}
                onClick={handleClose}
                aria-label="Close filters"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-grow-1 overflow-auto px-3">
              {/* Active filter chips */}
              {activeChips.length > 0 && (
                <div className="py-3 border-bottom">
                  <div className="d-flex flex-wrap gap-2">
                    {activeChips.map((chip) => (
                      <span
                        key={chip.label}
                        className="badge bg-dark bg-opacity-10 text-dark d-inline-flex align-items-center gap-1 px-2 py-1"
                      >
                        {chip.label}
                        <button
                          type="button"
                          className="btn-close btn-close-sm ms-1"
                          style={{ fontSize: '0.5rem' }}
                          onClick={chip.onRemove}
                          aria-label={`Remove ${chip.label} filter`}
                        />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Category */}
              <FilterSection title="Category">
                {FILTER_CATEGORIES.map((cat) => (
                  <div className="form-check mb-2" key={cat.value}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`cat-${cat.value}`}
                      checked={filters.categories.includes(cat.value)}
                      onChange={() => toggleCategory(cat.value)}
                    />
                    <label
                      className="form-check-label d-flex justify-content-between w-100 small"
                      htmlFor={`cat-${cat.value}`}
                    >
                      {cat.label}
                      <span className="text-muted">({cat.count})</span>
                    </label>
                  </div>
                ))}
              </FilterSection>

              {/* Brand */}
              <FilterSection title="Brand">
                {FILTER_BRANDS.map((brand) => (
                  <div className="form-check mb-2" key={brand.value}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`brand-${brand.value}`}
                      checked={filters.brands.includes(brand.value)}
                      onChange={() => toggleBrand(brand.value)}
                    />
                    <label
                      className="form-check-label d-flex justify-content-between w-100 small"
                      htmlFor={`brand-${brand.value}`}
                    >
                      {brand.label}
                      <span className="text-muted">({brand.count})</span>
                    </label>
                  </div>
                ))}
              </FilterSection>

              {/* Price Range */}
              <FilterSection title="Price Range">
                <div className="d-flex gap-2 align-items-center">
                  <div className="flex-fill">
                    <label htmlFor="price-min" className="form-label small text-muted mb-1">
                      Min
                    </label>
                    <input
                      type="number"
                      id="price-min"
                      className="form-control form-control-sm"
                      min={0}
                      value={filters.priceRange[0]}
                      onChange={handleMinPrice}
                      placeholder="0"
                    />
                  </div>
                  <span className="text-muted mt-4">–</span>
                  <div className="flex-fill">
                    <label htmlFor="price-max" className="form-label small text-muted mb-1">
                      Max
                    </label>
                    <input
                      type="number"
                      id="price-max"
                      className="form-control form-control-sm"
                      min={0}
                      value={filters.priceRange[1]}
                      onChange={handleMaxPrice}
                      placeholder="10000"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Rating */}
              <FilterSection title="Rating">
                {RATING_OPTIONS.map((r) => (
                  <RatingRow
                    key={r}
                    minRating={r}
                    isSelected={filters.rating === r}
                    onSelect={() => handleRating(r)}
                  />
                ))}
              </FilterSection>

              {/* Availability */}
              <FilterSection title="Availability">
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <div className="form-check mb-2" key={opt.value}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`avail-${opt.value}`}
                      checked={filters.availability.includes(opt.value)}
                      onChange={() => toggleAvailability(opt.value)}
                    />
                    <label
                      className="form-check-label small"
                      htmlFor={`avail-${opt.value}`}
                    >
                      {opt.label}
                    </label>
                  </div>
                ))}
              </FilterSection>
            </div>

            {/* Footer */}
            <div className="p-3 border-top d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary flex-fill"
                onClick={handleClearAll}
              >
                Clear All
              </button>
              <button
                type="button"
                className="btn btn-dark flex-fill d-lg-none"
                onClick={handleClose}
              >
                Apply
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
