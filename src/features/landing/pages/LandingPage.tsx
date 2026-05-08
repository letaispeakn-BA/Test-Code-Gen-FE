import { useState, useEffect } from 'react';
import { HeroBanner } from '../components/HeroBanner';
import { PromotionsSection } from '../components/PromotionsSection';
import { NewArrivalsCarousel } from '../components/NewArrivalsCarousel';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { SeasonalCampaigns } from '../components/SeasonalCampaigns';
import { SkeletonLoader } from '@/shared/components';
import { mockLandingPageData } from '@/core/api/mockData';

export function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div aria-busy="true" aria-label="Loading landing page">
        {/* Hero skeleton */}
        <SkeletonLoader variant="banner" className="mb-4" />

        {/* Promotions skeleton */}
        <div className="container py-5" style={{ maxWidth: '1200px' }}>
          <div className="row g-3">
            <div className="col-md-6">
              <SkeletonLoader variant="banner" />
            </div>
            <div className="col-md-6">
              <SkeletonLoader variant="banner" count={2} className="d-flex flex-column gap-3" />
            </div>
          </div>
        </div>

        {/* New arrivals skeleton */}
        <div className="container py-5" style={{ maxWidth: '1200px' }}>
          <div className="row g-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div className="col-md-3 col-sm-6" key={i}>
                <SkeletonLoader variant="card" />
              </div>
            ))}
          </div>
        </div>

        {/* Collections skeleton */}
        <div className="container py-5" style={{ maxWidth: '1200px' }}>
          <div className="row g-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div className="col-sm-6" key={i}>
                <SkeletonLoader variant="collection" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const {
    heroBanners,
    promotions,
    newArrivals,
    featuredCollections,
    seasonalCampaigns,
  } = mockLandingPageData;

  return (
    <div>
      {heroBanners.length > 0 && <HeroBanner banners={heroBanners} />}

      {promotions.length > 0 && <PromotionsSection promotions={promotions} />}

      {newArrivals.length > 0 && (
        <NewArrivalsCarousel products={newArrivals} />
      )}

      {featuredCollections.length > 0 && (
        <FeaturedCollections collections={featuredCollections} />
      )}

      {seasonalCampaigns.length > 0 && (
        <SeasonalCampaigns campaigns={seasonalCampaigns} />
      )}
    </div>
  );
}
