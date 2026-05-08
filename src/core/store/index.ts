export { store } from './store';
export type { RootState, AppDispatch } from './store';

export { useAppDispatch, useAppSelector } from './hooks';

// ─── UI actions ──────────────────────────────────────────────────────────────
export {
  toggleSearch,
  toggleFilterDrawer,
  toggleMobileMenu,
  setSearchQuery,
  closeAll,
  uiReducer,
} from './uiSlice';

// ─── Filters actions ─────────────────────────────────────────────────────────
export {
  setCategories,
  setBrands,
  setPriceRange,
  setRating,
  setAvailability,
  setSortBy,
  clearFilters,
  filtersReducer,
} from './filtersSlice';

// ─── Cart actions & selectors ────────────────────────────────────────────────
export {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  selectCartCount,
  cartReducer,
} from './cartSlice';

// ─── Wishlist actions & selectors ────────────────────────────────────────────
export {
  toggleWishlistItem,
  clearWishlist,
  selectWishlistCount,
  selectIsInWishlist,
  wishlistReducer,
} from './wishlistSlice';
