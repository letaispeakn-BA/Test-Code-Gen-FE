// ─── Product ────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isFeatured: boolean;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';
  description: string;
  tags: string[];
}

// ─── Category ───────────────────────────────────────────────────────────────

export interface CategoryChild {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image: string;
  children: CategoryChild[];
}

// ─── Landing Page ───────────────────────────────────────────────────────────

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface FeaturedCollection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface SeasonalCampaign {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  accentColor: string;
}

export interface LandingPageData {
  heroBanners: HeroBanner[];
  promotions: Promotion[];
  newArrivals: Product[];
  featuredCollections: FeaturedCollection[];
  seasonalCampaigns: SeasonalCampaign[];
}

// ─── Filters ────────────────────────────────────────────────────────────────

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface RatingOption {
  value: number;
  count: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  rating: number | null;
  availability: string[];
}

export interface SortOption {
  value: string;
  label: string;
}

export interface FilterMetadata {
  categories: FilterOption[];
  brands: FilterOption[];
  priceRange: PriceRange;
  ratings: RatingOption[];
}

// ─── Type Aliases (backward compatibility) ──────────────────────────────────

export type Banner = HeroBanner;
export type Campaign = SeasonalCampaign;
export type Collection = FeaturedCollection;

// ─── Search & Pagination ────────────────────────────────────────────────────

export interface SearchResult {
  products: Product[];
  totalResults: number;
  query: string;
  suggestions?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
