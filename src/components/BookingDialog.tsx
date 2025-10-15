'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Alert,
  Typography,
  Box,
} from '@mui/material';
import { Room, BookingFormData, bookingFormSchema } from '@/schemas/bookingSchema';
import { useBookingStore } from '@/store/bookingStore';
import { z } from 'zod';

/**
 * SOLID Principle: Single Responsibility
 * BookingDialog odpowiada tylko za formularz rezerwacji
 * 
 * Demonstracja:
 * - Zod: walidacja formularza
 * - Zustand: dodawanie rezerwacji do globalnego state
 * - MUI: komponenty UI
 */
interface BookingDialogProps {
  open: boolean;
  onClose: () => void;
  room: Room;
}

export function BookingDialog({ open, onClose, room }: BookingDialogProps) {
  const addBooking = useBookingStore((state) => state.addBooking);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Domyślne wartości formularza
  const [formData, setFormData] = useState<Partial<BookingFormData>>({
    roomId: room.id,
    guestName: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const handleChange = (field: keyof BookingFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'guests' ? parseInt(e.target.value) || 0 : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Czyść błąd dla tego pola
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleClose = () => {
    // Reset formularza i komunikatów
    setSuccessMessage('');
    setErrors({});
    setFormData({
      roomId: room.id,
      guestName: '',
      email: '',
      checkIn: '',
      checkOut: '',
      guests: 1,
    });
    onClose();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // ZOD WALIDACJA - sprawdza wszystkie reguły zdefiniowane w schema
      const validatedData = bookingFormSchema.parse(formData);

      // Wyślij rezerwację do API (zapis do bazy + email)
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedData),
      });
      
      if (!response.ok) {
        throw new Error('Błąd podczas tworzenia rezerwacji');
      }
      
      const result = await response.json();

      // Dodaj do Zustand store (dla koszyka)
      addBooking({
        ...validatedData,
        id: result.booking.id,
        createdAt: result.booking.createdAt,
        totalPrice: result.booking.totalPrice,
        status: 'pending' as const,
      });

      // Pokaż sukces
      setSuccessMessage(
        `Booking confirmed! Check your email for confirmation. Total cost: €${result.booking.totalPrice}`
      );
    } catch (error) {
      // Zod zwraca szczegółowe błędy walidacji
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      } else {
        setErrors({ general: 'Error creating booking. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          background: successMessage ? 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 700,
          fontSize: '1.5rem'
        }}
      >
        {successMessage ? '🎉 Success!' : `Book Room: ${room.name}`}
      </DialogTitle>
      <DialogContent>
        {successMessage ? (
          <Box sx={{ mt: 2 }}>
            <Alert severity="success" sx={{ mb: 3 }}>
              {successMessage}
            </Alert>
            <Typography variant="body1" paragraph>
              Your booking has been added to your cart.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              You can now:
            </Typography>
            <Box component="ul" sx={{ mt: 1 }}>
              <Typography component="li" variant="body2" color="text.secondary">
                Add more bookings
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                View your cart (click the cart icon in the top menu)
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Continue browsing rooms
              </Typography>
            </Box>
          </Box>
        ) : (
          <>
            <Box sx={{ mb: 2, mt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Price: €{room.pricePerNight} / night
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Type: {room.roomType} • {room.size} • {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.guestName}
                  onChange={handleChange('guestName')}
                  error={!!errors.guestName}
                  helperText={errors.guestName}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={handleChange('email')}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-in Date"
                  value={formData.checkIn}
                  onChange={handleChange('checkIn')}
                  error={!!errors.checkIn}
                  helperText={errors.checkIn}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-out Date"
                  value={formData.checkOut}
                  onChange={handleChange('checkOut')}
                  error={!!errors.checkOut}
                  helperText={errors.checkOut}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="number"
                  label="Number of Guests"
                  value={formData.guests}
                  onChange={handleChange('guests')}
                  error={!!errors.guests}
                  helperText={errors.guests}
                  inputProps={{ min: 1, max: 10 }}
                />
              </Grid>
            </Grid>
          </>
        )}
      </DialogContent>
      <DialogActions>
        {successMessage ? (
          <>
            <Button onClick={handleClose} variant="outlined">
              Add Another Booking
            </Button>
            <Button 
              onClick={handleClose} 
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, #45a049 0%, #7cb342 100%)',
                }
              }}
            >
              Got it!
            </Button>
          </>
        ) : (
          <>
            <Button onClick={handleClose}>Cancel</Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              disabled={isSubmitting}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 600,
                px: 3,
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                }
              }}
            >
              {isSubmitting ? 'Processing...' : 'Confirm Booking'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}

