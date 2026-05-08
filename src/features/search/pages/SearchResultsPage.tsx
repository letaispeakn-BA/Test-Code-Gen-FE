import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { mockProducts } from '@/core/api/mockData';
import type { Product } from '@/core/models';
import { EmptyState } from '@/shared/components';
import { ProductGrid } from '@/features/products/components/ProductGrid';

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const results = useMemo(() => {
    if (!query.trim()) return [] as Product[];

    const lowerQuery = query.toLowerCase();
    return (mockProducts as Product[]).filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.brand.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery) ||
        (p.tags?.some((t) => t.toLowerCase().includes(lowerQuery)) ?? false),
    );
  }, [query]);

  return (
    <main className="container py-4" style={{ maxWidth: '1200px' }}>
      {/* Header */}
      <div className="mb-4">
        {query.trim() ? (
          <>
            <h1 className="h3 fw-bold mb-1">
              Search results for: &ldquo;{query}&rdquo;
            </h1>
            <p className="text-muted mb-0">
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </p>
          </>
        ) : (
          <h1 className="h3 fw-bold mb-1">Search</h1>
        )}
      </div>

      {/* Results */}
      {query.trim() ? (
        results.length > 0 ? (
          <ProductGrid
            products={results}
            isLoading={false}
            error={undefined}
          />
        ) : (
          <EmptyState
            icon={Search}
            title="No results found"
            description={`We couldn't find any products matching "${query}". Try a different search term.`}
          />
        )
      ) : (
        <EmptyState
          icon={Search}
          title="Start searching"
          description="Enter a search term to find products."
        />
      )}
    </main>
  );
}
