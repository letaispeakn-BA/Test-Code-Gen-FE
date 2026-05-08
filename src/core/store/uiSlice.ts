import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UiState {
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
    },
    toggleFilterDrawer(state) {
      state.filterDrawerOpen = !state.filterDrawerOpen;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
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

export const uiReducer = uiSlice.reducer;
