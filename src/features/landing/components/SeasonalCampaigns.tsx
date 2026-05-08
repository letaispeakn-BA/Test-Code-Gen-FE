import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Campaign } from '@/core/models';

interface SeasonalCampaignsProps {
  campaigns: Campaign[];
}

function CampaignSection({
  campaign,
  index,
}: {
  campaign: Campaign;
  index: number;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  const isReversed = index % 2 !== 0;

  return (
    <div
      ref={sectionRef}
      className="py-5 overflow-hidden"
      aria-labelledby={`campaign-heading-${campaign.id}`}
    >
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div
          className={`row align-items-center g-4 ${isReversed ? 'flex-md-row-reverse' : ''}`}
        >
          {/* Image column */}
          <div className="col-md-6">
            <motion.div
              className="overflow-hidden rounded-3"
              style={{
                y: prefersReducedMotion ? 0 : imageY,
              }}
            >
              <img
                src={campaign.image}
                alt={campaign.title}
                loading="lazy"
                className="w-100 rounded-3 object-fit-cover"
                style={{ height: '450px' }}
              />
            </motion.div>
          </div>

          {/* Text column */}
          <div className="col-md-6">
            <motion.div
              className={`px-md-4 ${isReversed ? 'pe-md-5' : 'ps-md-5'}`}
              style={{
                y: prefersReducedMotion ? 0 : contentY,
              }}
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: isReversed ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {campaign.subtitle && (
                <p
                  className="text-uppercase fw-semibold mb-2"
                  style={{
                    fontSize: '0.8rem',
                    letterSpacing: '0.15em',
                    color: campaign.accentColor ?? '#6c757d',
                  }}
                >
                  {campaign.subtitle}
                </p>
              )}

              <h2
                id={`campaign-heading-${campaign.id}`}
                className="display-6 fw-bold mb-3"
              >
                {campaign.title}
              </h2>

              {campaign.description && (
                <p className="text-muted mb-4" style={{ lineHeight: 1.7 }}>
                  {campaign.description}
                </p>
              )}

              {campaign.ctaText && campaign.ctaLink && (
                <Link
                  to={campaign.ctaLink}
                  className="btn btn-lg d-inline-flex align-items-center gap-2 px-4 py-2 text-white"
                  style={{
                    backgroundColor: campaign.accentColor ?? '#212529',
                    borderColor: campaign.accentColor ?? '#212529',
                  }}
                >
                  {campaign.ctaText}
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SeasonalCampaigns({ campaigns }: SeasonalCampaignsProps) {
  if (campaigns.length === 0) {
    return null;
  }

  return (
    <section aria-label="Seasonal campaigns">
      {campaigns.map((campaign, index) => (
        <CampaignSection
          key={campaign.id}
          campaign={campaign}
          index={index}
        />
      ))}
    </section>
  );
}
