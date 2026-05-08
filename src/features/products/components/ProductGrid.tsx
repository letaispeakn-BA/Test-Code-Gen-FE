import { motion } from 'framer-motion';
import { PackageOpen } from 'lucide-react';
import type { Product } from '@/core/models';
import { ProductCard, SkeletonLoader, EmptyState, ErrorState } from '@/shared/components';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  error: string | undefined;
}

const CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
} as const;

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
} as const;

export function ProductGrid({ products, isLoading, error }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="row g-3">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="col-6 col-md-4 col-lg-3">
            <SkeletonLoader variant="card" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="No products found"
        description="Try adjusting your filters or search terms to find what you're looking for."
      />
    );
  }

  return (
    <motion.div
      className="row g-3"
      variants={CONTAINER_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      {products.map((product) => (
        <motion.div
          key={product.id}
          className="col-6 col-md-4 col-lg-3"
          variants={ITEM_VARIANTS}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
