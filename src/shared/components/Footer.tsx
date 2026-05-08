import { Link } from 'react-router-dom';

const FOOTER_LINKS = {
  Shop: [
    { label: 'New Arrivals', to: '/products?sort=newest' },
    { label: 'Women', to: '/category/women' },
    { label: 'Men', to: '/category/men' },
    { label: 'Kids', to: '/category/kids' },
    { label: 'Sale', to: '/category/sale' },
  ],
  Help: [
    { label: 'Customer Service', to: '#' },
    { label: 'Shipping & Returns', to: '#' },
    { label: 'Size Guide', to: '#' },
    { label: 'FAQ', to: '#' },
  ],
  Company: [
    { label: 'About Us', to: '#' },
    { label: 'Careers', to: '#' },
    { label: 'Sustainability', to: '#' },
    { label: 'Press', to: '#' },
  ],
} as const;

export function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto" role="contentinfo">
      <div className="container py-5" style={{ maxWidth: '1200px' }}>
        <div className="row g-4">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="text-decoration-none text-white">
              <span className="fw-bold fs-4" style={{ letterSpacing: '-0.5px' }}>
                EComm
              </span>
            </Link>
            <p className="text-white-50 mt-3 mb-0" style={{ maxWidth: '300px' }}>
              Discover premium products curated for your lifestyle. Quality, style, and sustainability in every piece.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div className="col-lg-2 col-md-3 col-6" key={title}>
              <h6 className="fw-semibold text-uppercase mb-3" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                {title}
              </h6>
              <ul className="list-unstyled mb-0">
                {links.map((link) => (
                  <li key={link.label} className="mb-2">
                    <Link
                      to={link.to}
                      className="text-white-50 text-decoration-none small"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-top border-secondary mt-4 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="text-white-50 small mb-0">
            &copy; {new Date().getFullYear()} EComm. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <Link to="#" className="text-white-50 text-decoration-none small">
              Privacy Policy
            </Link>
            <Link to="#" className="text-white-50 text-decoration-none small">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
