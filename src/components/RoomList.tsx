'use client';

import { Grid, Alert, CircularProgress, Box } from '@mui/material';
import { useGetRoomsQuery } from '@/store/hotelsApi';
import { RoomCard } from './RoomCard';

/**
 * SOLID Principle: Single Responsibility
 * RoomList odpowiada tylko za wyświetlanie listy pokoi
 * 
 * Demonstracja RTK Query:
 * - useGetRoomsQuery automatycznie fetchuje dane
 * - Zarządza stanem loading/error
 * - Cache'uje wyniki
 */
export function RoomList() {
  // RTK Query hook - zwraca data, loading, error states
  const { data: rooms, isLoading, isError, error } = useGetRoomsQuery();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        Błąd podczas ładowania pokoi: {error?.toString()}
      </Alert>
    );
  }

  if (!rooms || rooms.length === 0) {
    return (
      <Alert severity="info">
        Brak dostępnych pokoi
      </Alert>
    );
  }

  return (
    <Grid container spacing={3}>
      {rooms.map((room) => (
        <Grid item xs={12} sm={6} md={4} key={room.id}>
          <RoomCard room={room} />
        </Grid>
      ))}
    </Grid>
  );
}
