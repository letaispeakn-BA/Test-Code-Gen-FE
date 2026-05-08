import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Collection } from '@/core/models';

interface FeaturedCollectionsProps {
  collections: Collection[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const reducedMotionItemVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

function CollectionCard({ collection }: { collection: Collection }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      variants={prefersReducedMotion ? reducedMotionItemVariants : itemVariants}
      className="position-relative overflow-hidden rounded-3 h-100"
      style={{ minHeight: '320px', cursor: 'pointer' }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
      transition={{ type: 'tween', duration: 0.25 }}
    >
      {/* Background image with zoom on hover via CSS transition */}
      <img
        src={collection.image}
        alt={collection.name}
        loading="lazy"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{
          zIndex: 0,
          transition: 'transform 0.5s ease',
        }}
      />

      {/* Dark overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 60%)',
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className="position-relative d-flex flex-column justify-content-end h-100 p-4"
        style={{ zIndex: 2 }}
      >
        <h3 className="text-white fw-bold mb-1" style={{ fontSize: '1.35rem' }}>
          {collection.name}
        </h3>
        {collection.description && (
          <p
            className="text-white-50 mb-2"
            style={{ fontSize: '0.9rem', maxWidth: '280px' }}
          >
            {collection.description}
          </p>
        )}
        <div className="d-flex align-items-center justify-content-between">
          {collection.productCount != null && (
            <span className="text-white-50" style={{ fontSize: '0.8rem' }}>
              {collection.productCount} products
            </span>
          )}
          <Link
            to={`/collections/${collection.slug}`}
            className="btn btn-sm btn-outline-light d-inline-flex align-items-center gap-1"
            aria-label={`Explore ${collection.name}`}
          >
            Explore
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (collections.length === 0) {
    return null;
  }

  return (
    <section className="py-5 bg-light" aria-labelledby="collections-heading">
      <div className="container" style={{ maxWidth: '1200px' }}>
        {/* Section header */}
        <div className="text-center mb-4">
          <h2 id="collections-heading" className="display-6 fw-bold mb-2">
            Featured Collections
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            Curated selections to match your style
          </p>
        </div>

        {/* 2×2 grid */}
        <motion.div
          className="row g-3"
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {collections.slice(0, 4).map((collection) => (
            <div className="col-sm-6" key={collection.id}>
              <CollectionCard collection={collection} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
