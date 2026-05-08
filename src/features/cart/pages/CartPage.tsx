import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { EmptyState } from '@/shared/components';

export function CartPage() {
  const navigate = useNavigate();

  return (
    <main className="container py-4" style={{ maxWidth: '1200px' }}>
      <h1 className="h3 fw-bold mb-4">Shopping Cart</h1>

      <EmptyState
        icon={ShoppingCart}
        title="Your cart is empty"
        description="Looks like you haven't added anything to your cart yet. Start browsing to find something you love."
        actionLabel="Continue Shopping"
        onAction={() => navigate('/products')}
      />
    </main>
  );
}
