import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Promotion } from '@/core/models';

interface PromotionsSectionProps {
  promotions: Promotion[];
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: 'easeOut' },
  }),
};

const reducedMotionCardVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

function PromotionCard({
  banner,
  index,
  isLarge,
}: {
  banner: Promotion;
  index: number;
  isLarge: boolean;
}) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const variants = prefersReducedMotion
    ? reducedMotionCardVariants
    : cardVariants;

  return (
    <motion.div
      className="position-relative overflow-hidden rounded-3 h-100"
      style={{ minHeight: isLarge ? '420px' : '200px', cursor: 'pointer' }}
      variants={variants}
      custom={index * 0.15}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      transition={{ type: 'tween', duration: 0.25 }}
    >
      {/* Background image */}
      <img
        src={banner.image}
        alt=""
        loading="lazy"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{ zIndex: 0 }}
      />

      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 rounded-3"
        style={{
          background: 'linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6))',
          zIndex: 1,
          transition: 'background 0.3s ease',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className="position-relative d-flex flex-column justify-content-end h-100 p-4"
        style={{ zIndex: 2 }}
      >
        <h3 className="text-white fw-bold mb-1" style={{ fontSize: isLarge ? '1.75rem' : '1.25rem' }}>
          {banner.title}
        </h3>
        {banner.subtitle && (
          <p className="text-white-50 mb-3" style={{ fontSize: '0.95rem' }}>
            {banner.subtitle}
          </p>
        )}
        {banner.ctaText && banner.ctaLink && (
          <div>
            <Link
              to={banner.ctaLink}
              className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-1"
            >
              {banner.ctaText}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function PromotionsSection({ promotions }: PromotionsSectionProps) {
  if (promotions.length === 0) {
    return null;
  }

  const [first, ...rest] = promotions;

  return (
    <section className="py-5" aria-labelledby="promotions-heading">
      <div className="container" style={{ maxWidth: '1200px' }}>
        {/* Section header */}
        <div className="text-center mb-4">
          <h2
            id="promotions-heading"
            className="display-6 fw-bold mb-2"
          >
            Special Offers
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            Exclusive deals curated just for you
          </p>
        </div>

        {/* Bento grid */}
        <div className="row g-3">
          {/* Large card — spans 2 rows on md+ */}
          {first && (
            <div className="col-md-6">
              <div style={{ height: '100%' }}>
                <PromotionCard banner={first} index={0} isLarge />
              </div>
            </div>
          )}

          {/* Smaller cards stacked */}
          <div className="col-md-6">
            <div className="row g-3 h-100">
              {rest.slice(0, 2).map((promo, idx) => (
                <div className="col-12" key={promo.id} style={{ flex: '1 1 0' }}>
                  <PromotionCard banner={promo} index={idx + 1} isLarge={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
