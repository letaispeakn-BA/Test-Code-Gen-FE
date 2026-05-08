import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, StarHalf } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/core/models';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
  isInWishlist?: boolean;
}

function renderStars(rating: number) {
  const stars: ReactNode[] = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const adjustedFull = rating - fullStars >= 0.75 ? fullStars + 1 : fullStars;

  for (let i = 0; i < adjustedFull; i++) {
    stars.push(
      <Star
        key={`full-${i.toString()}`}
        size={14}
        className="text-warning"
        fill="currentColor"
        aria-hidden="true"
      />
    );
  }

  if (hasHalfStar) {
    stars.push(
      <StarHalf
        key="half"
        size={14}
        className="text-warning"
        fill="currentColor"
        aria-hidden="true"
      />
    );
  }

  const emptyCount = 5 - adjustedFull - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyCount; i++) {
    stars.push(
      <Star
        key={`empty-${i.toString()}`}
        size={14}
        className="text-muted"
        aria-hidden="true"
      />
    );
  }

  return stars;
}

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const hasDiscount =
    product.originalPrice != null && product.originalPrice > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100
      )
    : 0;

  return (
    <motion.div
      className="card h-100 border-0 shadow-sm overflow-hidden"
      whileHover={{ y: -4 }}
      transition={{ type: 'tween', duration: 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="position-relative overflow-hidden">
        <Link to="#" aria-label={`View ${product.name} details`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="card-img-top object-fit-cover"
            style={{ height: '260px' }}
          />
        </Link>

        {/* Badges */}
        <div className="position-absolute top-0 start-0 p-2 d-flex flex-column gap-1">
          {product.isNew && (
            <span className="badge bg-success">New</span>
          )}
          {hasDiscount && (
            <span className="badge bg-danger">-{discountPercent}%</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          className={`btn btn-sm rounded-circle position-absolute top-0 end-0 m-2 d-flex align-items-center justify-content-center ${
            isInWishlist ? 'btn-danger' : 'btn-light'
          }`}
          style={{ width: '36px', height: '36px' }}
          onClick={() => onToggleWishlist?.(product.id)}
          aria-label={
            isInWishlist
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
        >
          <Heart
            size={16}
            fill={isInWishlist ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        {/* Quick Add to Cart overlay */}
        {isHovered && (
          <div className="position-absolute bottom-0 start-0 end-0 p-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
            >
              <button
                type="button"
                className="btn btn-dark w-100 d-flex align-items-center justify-content-center gap-2"
                onClick={() => onAddToCart?.(product.id)}
                disabled={product.availability === 'out_of_stock'}
                aria-label={`Add ${product.name} to cart`}
              >
                <ShoppingCart size={16} aria-hidden="true" />
                <span>
                  {product.availability === 'out_of_stock'
                    ? 'Out of Stock'
                    : 'Add to Cart'}
                </span>
              </button>
            </motion.div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="card-body d-flex flex-column p-3">
        {/* Brand */}
        <p className="text-muted text-uppercase small mb-1 fw-semibold">
          {product.brand}
        </p>

        {/* Product name */}
        <Link
          to="#"
          className="text-decoration-none text-body"
          aria-label={`View ${product.name} details`}
        >
          <h6 className="card-title mb-1 text-truncate" title={product.name}>
            {product.name}
          </h6>
        </Link>

        {/* Rating */}
        <div
          className="d-flex align-items-center gap-1 mb-2"
          role="img"
          aria-label={`Rating: ${product.rating} out of 5 stars, ${product.reviewCount} reviews`}
        >
          <div className="d-flex align-items-center">
            {renderStars(product.rating)}
          </div>
          <span className="text-muted small">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="d-flex align-items-center gap-2 mt-auto">
          <span className="fw-bold fs-5">{formatPrice(product.price)}</span>
          {hasDiscount && (
            <span className="text-muted text-decoration-line-through small">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>

        {/* Availability indicator */}
        {product.availability === 'low_stock' && (
          <p className="text-warning small mb-0 mt-1 fw-semibold">
            Limited Stock
          </p>
        )}
        {product.availability === 'out_of_stock' && (
          <p className="text-danger small mb-0 mt-1 fw-semibold">
            Out of Stock
          </p>
        )}
      </div>
    </motion.div>
  );
}
