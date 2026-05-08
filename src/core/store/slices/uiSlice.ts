import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
  searchOpen: boolean;
  filterDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
}

const initialState: UiState = {
  searchOpen: false,
  filterDrawerOpen: false,
  mobileMenuOpen: false,
  searchQuery: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSearch(state) {
      state.searchOpen = !state.searchOpen;
      if (state.searchOpen) {
        state.mobileMenuOpen = false;
        state.filterDrawerOpen = false;
      }
    },
    toggleFilterDrawer(state) {
      state.filterDrawerOpen = !state.filterDrawerOpen;
      if (state.filterDrawerOpen) {
        state.searchOpen = false;
        state.mobileMenuOpen = false;
      }
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      if (state.mobileMenuOpen) {
        state.searchOpen = false;
        state.filterDrawerOpen = false;
      }
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    closeAll(state) {
      state.searchOpen = false;
      state.filterDrawerOpen = false;
      state.mobileMenuOpen = false;
    },
  },
});

export const {
  toggleSearch,
  toggleFilterDrawer,
  toggleMobileMenu,
  setSearchQuery,
  closeAll,
} = uiSlice.actions;

export default uiSlice.reducer;
