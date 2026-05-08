import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FilterState } from '@/core/models';

interface FiltersSliceState extends FilterState {
  sortBy: string;
}

const initialState: FiltersSliceState = {
  categories: [],
  brands: [],
  priceRange: [0, 10000],
  rating: null,
  availability: [],
  sortBy: 'recommended',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategories(state, action: PayloadAction<string[]>) {
      state.categories = action.payload;
    },
    setBrands(state, action: PayloadAction<string[]>) {
      state.brands = action.payload;
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceRange = action.payload;
    },
    setRating(state, action: PayloadAction<number | null>) {
      state.rating = action.payload;
    },
    setAvailability(state, action: PayloadAction<string[]>) {
      state.availability = action.payload;
    },
    setSortBy(state, action: PayloadAction<string>) {
      state.sortBy = action.payload;
    },
    clearFilters(state) {
      state.categories = initialState.categories;
      state.brands = initialState.brands;
      state.priceRange = initialState.priceRange;
      state.rating = initialState.rating;
      state.availability = initialState.availability;
      state.sortBy = initialState.sortBy;
    },
  },
});

export const {
  setCategories,
  setBrands,
  setPriceRange,
  setRating,
  setAvailability,
  setSortBy,
  clearFilters,
} = filtersSlice.actions;

export const filtersReducer = filtersSlice.reducer;
