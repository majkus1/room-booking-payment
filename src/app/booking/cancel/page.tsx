'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Button,
  Alert,
  Container,
} from '@mui/material';
import { Cancel, Home, Payment } from '@mui/icons-material';

/**
 * Strona anulowania płatności
 * Wyświetla informację o nieudanej płatności
 */

function BookingCancelContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('booking_id');

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        {/* Ikona błędu */}
        <Box sx={{ mb: 3 }}>
          <Cancel 
            sx={{ 
              fontSize: 80, 
              color: 'error.main',
              mb: 2 
            }} 
          />
        </Box>

        {/* Tytuł */}
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom
          sx={{
            background: 'linear-gradient(135deg, #f44336 0%, #ff5722 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700
          }}
        >
          Payment Cancelled
        </Typography>

        {/* Opis */}
        <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
          Your payment has been cancelled or was not completed.
          The booking remains in "pending payment" status.
        </Typography>

        {/* Alert */}
        <Alert 
          severity="warning" 
          sx={{ mb: 3 }}
        >
          <Typography variant="body2">
            <strong>Don't worry!</strong><br />
            You can try again at any time.
          </Typography>
        </Alert>

        {/* Przyciski akcji */}
        <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
          <Button
            variant="contained"
            startIcon={<Payment />}
            onClick={() => router.push('/')}
            sx={{ flex: 1 }}
          >
            Try Again
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<Home />}
            onClick={() => router.push('/')}
            sx={{ flex: 1 }}
          >
            Return to Homepage
          </Button>
        </Box>

        {/* Dodatkowe informacje */}
        <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary">
            Need help?<br />
            📧 contact@yourhotel.com<br />
            📞 +1 555 123 4567
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default function BookingCancelPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingCancelContent />
    </Suspense>
  );
}
