import { Fragment } from 'react';
import type { ReactNode } from 'react';

type SkeletonVariant = 'card' | 'banner' | 'text' | 'collection';

interface SkeletonLoaderProps {
  variant: SkeletonVariant;
  count?: number;
  className?: string;
}

function CardSkeleton() {
  return (
    <div className="card h-100 border-0 shadow-sm" aria-hidden="true">
      <div
        className="card-img-top placeholder-glow bg-secondary bg-opacity-25"
        style={{ height: '260px' }}
      />
      <div className="card-body">
        {/* Brand */}
        <p className="placeholder-glow mb-1">
          <span className="placeholder col-4 placeholder-sm" />
        </p>
        {/* Title */}
        <p className="placeholder-glow mb-1">
          <span className="placeholder col-8" />
        </p>
        {/* Rating */}
        <p className="placeholder-glow mb-2">
          <span className="placeholder col-6 placeholder-sm" />
        </p>
        {/* Price */}
        <p className="placeholder-glow mb-0">
          <span className="placeholder col-3 placeholder-lg" />
        </p>
      </div>
    </div>
  );
}

function BannerSkeleton() {
  return (
    <div
      className="placeholder-glow rounded overflow-hidden position-relative"
      aria-hidden="true"
    >
      <div
        className="bg-secondary bg-opacity-25 w-100"
        style={{ height: '400px' }}
      />
      <div className="position-absolute top-50 start-0 translate-middle-y p-4 w-50">
        <p className="placeholder-glow mb-2">
          <span className="placeholder col-6 placeholder-lg" />
        </p>
        <p className="placeholder-glow mb-3">
          <span className="placeholder col-10" />
        </p>
        <p className="placeholder-glow">
          <span className="placeholder col-3 placeholder-lg" />
        </p>
      </div>
    </div>
  );
}

function TextSkeleton() {
  return (
    <p className="placeholder-glow mb-2" aria-hidden="true">
      <span className="placeholder col-12" />
    </p>
  );
}

function CollectionSkeleton() {
  return (
    <div className="card border-0 shadow-sm overflow-hidden" aria-hidden="true">
      <div
        className="bg-secondary bg-opacity-25 w-100"
        style={{ height: '200px' }}
      />
      <div className="card-body text-center">
        <p className="placeholder-glow mb-1">
          <span className="placeholder col-6" />
        </p>
        <p className="placeholder-glow mb-0">
          <span className="placeholder col-4 placeholder-sm" />
        </p>
      </div>
    </div>
  );
}

const variantMap: Record<SkeletonVariant, () => ReactNode> = {
  card: CardSkeleton,
  banner: BannerSkeleton,
  text: TextSkeleton,
  collection: CollectionSkeleton,
};

export function SkeletonLoader({
  variant,
  count = 1,
  className = '',
}: SkeletonLoaderProps) {
  const SkeletonComponent = variantMap[variant];

  return (
    <div
      className={className}
      role="status"
      aria-label="Loading content"
      aria-busy="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <Fragment key={index}>
          <SkeletonComponent />
        </Fragment>
      ))}
      <span className="visually-hidden">Loading...</span>
    </div>
  );
}
