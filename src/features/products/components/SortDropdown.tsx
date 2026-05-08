import { useCallback, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAppDispatch, useAppSelector, setSortBy } from '@/core/store';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'best_selling', label: 'Best Selling' },
] as const;

export function SortDropdown() {
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector((s) => s.filters.sortBy);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'Recommended';

  const handleSelect = useCallback(
    (value: string) => {
      dispatch(setSortBy(value));
      setIsOpen(false);
    },
    [dispatch],
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (!dropdownRef.current?.contains(e.relatedTarget as Node)) {
        setIsOpen(false);
      }
    },
    [],
  );

  return (
    <div
      className="dropdown"
      ref={dropdownRef}
      onBlur={handleBlur}
    >
      <button
        type="button"
        className="btn btn-outline-secondary d-flex align-items-center gap-2"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Sort by: ${currentLabel}`}
      >
        <span className="d-none d-sm-inline small">Sort:</span>
        <span className="fw-semibold small">{currentLabel}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {isOpen && (
        <ul
          className="dropdown-menu show mt-1 shadow-sm"
          role="listbox"
          aria-label="Sort options"
        >
          {SORT_OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className={`dropdown-item small ${
                  sortBy === option.value ? 'active' : ''
                }`}
                role="option"
                aria-selected={sortBy === option.value}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
