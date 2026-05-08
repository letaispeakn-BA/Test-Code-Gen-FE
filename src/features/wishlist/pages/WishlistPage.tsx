import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { EmptyState } from '@/shared/components';

export function WishlistPage() {
  const navigate = useNavigate();

  return (
    <main className="container py-4" style={{ maxWidth: '1200px' }}>
      <h1 className="h3 fw-bold mb-4">My Wishlist</h1>

      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save items you love to your wishlist and they'll appear here."
        actionLabel="Start Shopping"
        onAction={() => navigate('/products')}
      />
    </main>
  );
}
