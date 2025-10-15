import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Room, roomSchema } from '@/schemas/bookingSchema';
import { z } from 'zod';

/**
 * RTK QUERY - API Integration
 * 
 * RTK Query to potężne narzędzie do:
 * 1. Automatycznego cache'owania danych
 * 2. Zarządzania stanem loading/error
 * 3. Automatycznego re-fetchowania
 * 4. Optymistycznych updates
 * 
 * W prawdziwej aplikacji base URL byłby z ENV variables
 */
export const roomsApi = createApi({
  reducerPath: 'roomsApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: '/api',
  }),
  // Tag types dla cache invalidation
  tagTypes: ['Rooms', 'Room'],
  endpoints: (builder) => ({
    // GET wszystkich pokoi
    getRooms: builder.query<Room[], void>({
      query: () => '/hotels',
      // Walidacja odpowiedzi z API za pomocą Zod
      transformResponse: (response: unknown) => {
        const schema = z.array(roomSchema);
        return schema.parse(response);
      },
      // Cache tagging
      providesTags: ['Rooms'],
      
      /**
       * CACHE CONFIGURATION:
       * 
       * keepUnusedDataFor: Jak długo trzymać dane w cache (sekundy)
       * - Domyślnie: 60 sekund
       * - Po tym czasie: automatyczny refetch przy następnym użyciu
       */
      keepUnusedDataFor: 60, // Cache przez 60 sekund
    }),
    
    // GET pojedynczego pokoju
    getRoomById: builder.query<Room, number>({
      query: (id) => `/hotels/${id}`,
      transformResponse: (response: unknown) => {
        return roomSchema.parse(response);
      },
      providesTags: (result, error, id) => [{ type: 'Room', id }],
    }),
  }),
});

/**
 * RTK Query automatycznie generuje hooks:
 * - useGetRoomsQuery - do pobierania wszystkich pokoi
 * - useGetRoomByIdQuery - do pobierania pojedynczego pokoju
 * 
 * Każdy hook zwraca: { data, isLoading, isError, error, refetch }
 */
export const { 
  useGetRoomsQuery, 
  useGetRoomByIdQuery,
} = roomsApi;

