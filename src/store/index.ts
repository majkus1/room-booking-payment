import { configureStore } from '@reduxjs/toolkit';
import { roomsApi } from './hotelsApi';

/**
 * Redux Store Configuration z RTK Query
 * 
 * RTK Query automatycznie zarządza:
 * - Cache'owaniem danych
 * - Loading states
 * - Error handling
 * - Re-fetching
 */
export const store = configureStore({
  reducer: {
    // RTK Query reducer
    [roomsApi.reducerPath]: roomsApi.reducer,
  },
  // Middleware dla RTK Query (cache, invalidation, etc.)
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(roomsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

