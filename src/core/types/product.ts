export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  availability: 'In Stock' | 'Out of Stock' | 'Limited';
  tags: string[];
  createdAt: string;
  bestSeller?: boolean;
}
