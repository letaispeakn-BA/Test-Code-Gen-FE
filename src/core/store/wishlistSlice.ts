import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';

interface WishlistState {
  items: string[];
}

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistItem(state, action: PayloadAction<string>) {
      const productId = action.payload;
      const index = state.items.indexOf(productId);

      if (index === -1) {
        state.items.push(productId);
      } else {
        state.items.splice(index, 1);
      }
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const { toggleWishlistItem, clearWishlist } = wishlistSlice.actions;

export const selectWishlistCount = (state: RootState): number =>
  state.wishlist.items.length;

export const selectIsInWishlist = (state: RootState, productId: string): boolean =>
  state.wishlist.items.includes(productId);

export const wishlistReducer = wishlistSlice.reducer;
