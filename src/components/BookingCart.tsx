'use client';

import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Button,
  Chip,
  Paper,
  Alert,
} from '@mui/material';
import { Delete, Euro, Close, Payment, CheckCircle } from '@mui/icons-material';
import { useBookingStore } from '@/store/bookingStore';
import { formatDate } from '@/utils/dateUtils';
import { useState, useEffect } from 'react';

/**
 * SOLID Principle: Single Responsibility
 * BookingCart odpowiada tylko za wyświetlanie koszyka rezerwacji
 * 
 * Demonstracja:
 * - Zustand: odczyt i usuwanie rezerwacji
 * - MUI: Drawer, List, Paper
 * - Utility functions: formatDate
 */
interface BookingCartProps {
  open: boolean;
  onClose: () => void;
}

export function BookingCart({ open, onClose }: BookingCartProps) {
  const bookings = useBookingStore((state) => state.bookings);
  const removeBooking = useBookingStore((state) => state.removeBooking);
  const updateBookingStatus = useBookingStore((state) => state.updateBookingStatus);
  const clearBookings = useBookingStore((state) => state.clearBookings);
  const getTotalPrice = useBookingStore((state) => state.getTotalPrice);
  
  const [processingBookings, setProcessingBookings] = useState<Set<string>>(new Set());
  const [error, setError] = useState('');

  const totalPrice = getTotalPrice();
  
  // Sprawdź status rezerwacji w bazie danych
  const checkBookingStatus = async (bookingId: string) => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}/status`);
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.booking) {
          updateBookingStatus(bookingId, data.booking.status);
        }
      }
    } catch (error) {
      console.error('Błąd podczas sprawdzania statusu rezerwacji:', error);
    }
  };
  
  // Sprawdź status wszystkich rezerwacji przy otwarciu koszyka
  useEffect(() => {
    if (open) {
      bookings.forEach(booking => {
        if (booking.status === 'pending') {
          checkBookingStatus(booking.id);
        }
      });
    }
  }, [open, bookings]);
  
  const handlePayment = async (bookingId: string) => {
    // Dodaj booking ID do zbioru przetwarzanych
    setProcessingBookings(prev => new Set(prev).add(bookingId));
    setError('');
    
    try {
      const response = await fetch('/api/payments/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bookingId }),
      });
      
      if (!response.ok) {
        throw new Error('Błąd podczas tworzenia sesji płatności');
      }
      
      const data = await response.json();
      
      if (data.success && data.url) {
        // Przekieruj do Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error('Błąd podczas tworzenia linku płatności');
      }
    } catch (error) {
      console.error('Błąd płatności:', error);
      setError('Błąd podczas inicjalizacji płatności. Spróbuj ponownie.');
    } finally {
      // Usuń booking ID ze zbioru przetwarzanych
      setProcessingBookings(prev => {
        const newSet = new Set(prev);
        newSet.delete(bookingId);
        return newSet;
      });
    }
  };

  return (
    <Drawer 
      anchor="right" 
      open={open} 
      onClose={onClose}
      variant="temporary"
      sx={{
        '& .MuiDrawer-paper': {
          zIndex: 1500, // Znacznie wyższy niż header (1300)
          position: 'fixed',
          right: 0,
          top: 0,
          height: '100vh',
          maxWidth: '90vw' // Maksymalnie 90% szerokości viewport na mobile
        }
      }}
      ModalProps={{
        style: {
          zIndex: 1500
        }
      }}
    >
      <Box sx={{ width: 420, p: 2 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography 
            variant="h5" 
            component="h2"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.01em'
            }}
          >
            Your Room Bookings
          </Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Pusta koszyk */}
        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {bookings.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Your cart is empty
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add bookings by clicking "Book Now" on a room
            </Typography>
          </Box>
        ) : (
          <>
            {/* Lista rezerwacji */}
            <List sx={{ mb: 2 }}>
              {bookings
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) // Sortuj od najnowszej do najstarszej
                .map((booking, index) => {
                  // Numeracja: najstarsza rezerwacja = #1, najnowsza = ostatni numer
                  const roomNumber = bookings.length - index;
                  return (
                <Box key={booking.id}>
                  <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                          Room #{roomNumber}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          <strong>Guest:</strong> {booking.guestName}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          <strong>Email:</strong> {booking.email}
                        </Typography>
                        
                        <Box sx={{ mt: 1, mb: 1 }}>
                          <Chip 
                            label={`${new Date(booking.checkIn).toLocaleDateString('en-US')}`}
                            size="small" 
                            sx={{ mr: 1, mb: 1 }} 
                          />
                          <Chip 
                            label={`→`}
                            size="small" 
                            variant="outlined"
                            sx={{ mr: 1, mb: 1 }} 
                          />
                          <Chip 
                            label={`${new Date(booking.checkOut).toLocaleDateString('en-US')}`}
                            size="small" 
                            sx={{ mb: 1 }} 
                          />
                        </Box>
                        
                        <Typography variant="body2" color="text.secondary">
                          <strong>Guests:</strong> {booking.guests}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                          <Euro sx={{ fontSize: 20, color: 'primary.main', mr: 0.5 }} />
                          <Typography variant="h6" color="primary.main">
                            {booking.totalPrice}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                          {booking.status === 'paid' ? (
                            // Status opłacone
                            <Box sx={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: 1, 
                              flex: 1,
                              bgcolor: 'success.50',
                              p: 1.5,
                              borderRadius: 1,
                              border: '1px solid',
                              borderColor: 'success.main'
                            }}>
                              <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
                              <Typography variant="body2" color="success.main" fontWeight="bold">
                                Paid ✅
                              </Typography>
                            </Box>
                          ) : (
                            // Przycisk płatności
                            <Button
                              variant="contained"
                              startIcon={<Payment />}
                              onClick={() => handlePayment(booking.id)}
                              disabled={processingBookings.has(booking.id)}
                              size="small"
                              sx={{ flex: 1 }}
                            >
                              {processingBookings.has(booking.id) ? 'Processing...' : 'Pay Now'}
                            </Button>
                          )}
                          
                          <IconButton 
                            onClick={() => removeBooking(booking.id)}
                            color="error"
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                </Box>
                  );
                })}
            </List>

            {/* Podsumowanie */}
            <Divider sx={{ mb: 2 }} />
            
            <Paper elevation={2} sx={{ p: 2, bgcolor: 'primary.50', mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">
                  Total:
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Euro sx={{ fontSize: 24, color: 'primary.main', mr: 0.5 }} />
                  <Typography variant="h5" color="primary.main" fontWeight="bold">
                    {totalPrice}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
              </Typography>
            </Paper>

            {/* Akcje */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button 
                variant="outlined" 
                color="error" 
                fullWidth
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear all bookings?')) {
                    clearBookings();
                  }
                }}
              >
                Clear All
              </Button>
              <Button 
                variant="contained" 
                fullWidth
                onClick={onClose}
              >
                Continue
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
}

