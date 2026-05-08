import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from '@/shared/components';

// ─── Lazy-loaded pages ──────────────────────────────────────────────────────

const LandingPage = lazy(() =>
  import('@/features/landing').then((m) => ({ default: m.LandingPage }))
);
const ProductsPage = lazy(() =>
  import('@/features/products').then((m) => ({ default: m.ProductsPage }))
);
const CategoryPage = lazy(() =>
  import('@/features/categories').then((m) => ({ default: m.CategoryPage }))
);
const SearchResultsPage = lazy(() =>
  import('@/features/search').then((m) => ({ default: m.SearchResultsPage }))
);
const LoginPage = lazy(() =>
  import('@/features/auth').then((m) => ({ default: m.LoginPage }))
);
const WishlistPage = lazy(() =>
  import('@/features/wishlist').then((m) => ({ default: m.WishlistPage }))
);
const CartPage = lazy(() =>
  import('@/features/cart').then((m) => ({ default: m.CartPage }))
);

// ─── Page Loading Fallback ──────────────────────────────────────────────────

function PageLoader() {
  return (
    <div
      className="d-flex justify-content-center align-items-center py-5"
      style={{ minHeight: '60vh' }}
      role="status"
      aria-label="Loading page"
    >
      <div className="spinner-border text-dark" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

// ─── App ────────────────────────────────────────────────────────────────────

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="flex-grow-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
