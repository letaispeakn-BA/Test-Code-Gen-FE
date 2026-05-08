import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/core/api';
import { uiReducer } from './uiSlice';
import { filtersReducer } from './filtersSlice';
import { cartReducer } from './cartSlice';
import { wishlistReducer } from './wishlistSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    ui: uiReducer,
    filters: filtersReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
