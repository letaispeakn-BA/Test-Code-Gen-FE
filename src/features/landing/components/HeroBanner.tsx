import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Banner } from '@/core/models';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

interface HeroBannerProps {
  banners: Banner[];
}

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const reducedMotionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
  exit: { opacity: 0, transition: { duration: 0.01 } },
};

export function HeroBanner({ banners }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const variants = prefersReducedMotion ? reducedMotionVariants : textVariants;

  if (banners.length === 0) {
    return null;
  }

  return (
    <section aria-label="Featured promotions" className="position-relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={banners.length > 1}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-100"
        style={{ height: 'clamp(50vh, 60vh, 70vh)' }}
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <div
              className="position-relative w-100 h-100"
              style={{
                backgroundImage: `url(${banner.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Gradient overlay */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background: 'linear-gradient(to right, rgba(0,0,0,0.5) 40%, transparent 100%)',
                }}
                aria-hidden="true"
              />

              {/* Content */}
              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center">
                <div className="container" style={{ maxWidth: '1200px' }}>
                  <div className="row">
                    <div className="col-lg-7 col-md-9 col-11">
                      <AnimatePresence mode="wait">
                        {activeIndex === index && (
                          <div key={banner.id}>
                            {banner.subtitle && (
                              <motion.p
                                className="text-uppercase fw-semibold letter-spacing-2 mb-2 text-white-50"
                                style={{
                                  fontSize: '0.85rem',
                                  letterSpacing: '0.15em',
                                }}
                                variants={variants}
                                custom={0.1}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                              >
                                {banner.subtitle}
                              </motion.p>
                            )}

                            <motion.h1
                              className="display-3 fw-bold text-white mb-3"
                              variants={variants}
                              custom={0.2}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                            >
                              {banner.title}
                            </motion.h1>

                            {banner.description && (
                              <motion.p
                                className="lead text-white mb-4"
                                style={{ opacity: 0.9, maxWidth: '500px' }}
                                variants={variants}
                                custom={0.35}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                              >
                                {banner.description}
                              </motion.p>
                            )}

                            {banner.ctaText && banner.ctaLink && (
                              <motion.div
                                variants={variants}
                                custom={0.5}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                              >
                                <Link
                                  to={banner.ctaLink}
                                  className="btn btn-light btn-lg d-inline-flex align-items-center gap-2 px-4 py-2"
                                >
                                  {banner.ctaText}
                                  <ArrowRight size={20} aria-hidden="true" />
                                </Link>
                              </motion.div>
                            )}
                          </div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
