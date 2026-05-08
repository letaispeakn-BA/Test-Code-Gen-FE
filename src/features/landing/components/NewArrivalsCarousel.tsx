import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '@/shared/components';
import type { Product } from '@/core/models';
import type { NavigationOptions } from 'swiper/types';

import 'swiper/css';
import 'swiper/css/navigation';

interface NewArrivalsCarouselProps {
  products: Product[];
}

export function NewArrivalsCarousel({ products }: NewArrivalsCarouselProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-5" aria-labelledby="new-arrivals-heading">
      <div className="container" style={{ maxWidth: '1200px' }}>
        {/* Section header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 id="new-arrivals-heading" className="display-6 fw-bold mb-0">
            New Arrivals
          </h2>
          <div className="d-flex align-items-center gap-3">
            <Link
              to="/products?sort=newest"
              className="text-decoration-none fw-semibold d-none d-md-inline-flex align-items-center gap-1"
            >
              View All
              <ChevronRight size={18} aria-hidden="true" />
            </Link>

            {/* Navigation arrows — desktop only */}
            <div className="d-none d-md-flex gap-2">
              <button
                ref={prevRef}
                type="button"
                className="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center p-0"
                style={{ width: '40px', height: '40px' }}
                aria-label="Previous products"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                ref={nextRef}
                type="button"
                className="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center p-0"
                style={{ width: '40px', height: '40px' }}
                aria-label="Next products"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile "View All" link */}
        <div className="d-md-none mb-3">
          <Link
            to="/products?sort=newest"
            className="text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            View All
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Carousel */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={1.2}
          breakpoints={{
            576: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            992: { slidesPerView: 4, spaceBetween: 24 },
          }}
          onInit={(swiper) => {
            const nav = swiper.params.navigation as NavigationOptions | undefined;
            if (nav) {
              nav.prevEl = prevRef.current;
              nav.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
