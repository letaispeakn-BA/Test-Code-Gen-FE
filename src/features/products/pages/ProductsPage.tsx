import { useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useAppDispatch, useAppSelector, toggleFilterDrawer } from '@/core/store';
import { mockProducts } from '@/core/api/mockData';
import type { Product } from '@/core/models';
import { FilterDrawer } from '../components/FilterDrawer';
import { SortDropdown } from '../components/SortDropdown';
import { ProductGrid } from '../components/ProductGrid';

function applyFilters(products: Product[], filters: {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  rating: number | null;
  availability: string[];
  sortBy: string;
}): Product[] {
  let result = [...products];

  // Category filter
  if (filters.categories.length > 0) {
    result = result.filter((p) => filters.categories.includes(p.category));
  }

  // Brand filter
  if (filters.brands.length > 0) {
    result = result.filter((p) => filters.brands.includes(p.brand));
  }

  // Price range filter
  result = result.filter(
    (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1],
  );

  // Rating filter
  if (filters.rating !== null) {
    result = result.filter((p) => p.rating >= filters.rating!);
  }

  // Availability filter
  if (filters.availability.length > 0) {
    result = result.filter((p) => filters.availability.includes(p.availability));
  }

  // Sorting
  switch (filters.sortBy) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      result.sort((a, b) => b.id.localeCompare(a.id));
      break;
    case 'best_selling':
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'recommended':
    default:
      result.sort((a, b) => b.rating - a.rating);
      break;
  }

  return result;
}

export function ProductsPage() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);

  const filteredProducts = useMemo(
    () => applyFilters(mockProducts as Product[], filters),
    [filters],
  );

  return (
    <main className="container py-4" style={{ maxWidth: '1200px' }}>
      <FilterDrawer />

      {/* Page header */}
      <div className="mb-4">
        <h1 className="h3 fw-bold mb-1">All Products</h1>
        <p className="text-muted mb-0">
          Discover our curated collection of premium products
        </p>
      </div>

      {/* Toolbar */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn btn-outline-dark d-flex align-items-center gap-2"
            onClick={() => dispatch(toggleFilterDrawer())}
            aria-label="Open filters"
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
            <span className="small fw-semibold">Filters</span>
          </button>
          <span className="text-muted small">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </span>
        </div>
        <SortDropdown />
      </div>

      {/* Product grid */}
      <ProductGrid
        products={filteredProducts}
        isLoading={false}
        error={undefined}
      />
    </main>
  );
}
