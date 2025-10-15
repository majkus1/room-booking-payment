'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Button,
  Alert,
  CircularProgress,
  Container,
} from '@mui/material';
import { CheckCircle, Email, Home } from '@mui/icons-material';

/**
 * Strona sukcesu płatności
 * Wyświetla potwierdzenie udanej płatności
 */

function BookingSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  
  const [isLoading, setIsLoading] = useState(true);
  const [bookingData, setBookingData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sessionId) {
      // Symulacja pobierania danych o płatności
      // W rzeczywistej aplikacji można by pobrać dane z Stripe API
      setTimeout(() => {
        setBookingData({
          sessionId,
          amount: '€150.00', // Przykładowa kwota
          status: 'paid',
        });
        setIsLoading(false);
      }, 2000);
    } else {
      setError('No payment session ID');
      setIsLoading(false);
    }
  }, [sessionId]);

  if (isLoading) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Checking payment status...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
        <Button
          variant="contained"
          startIcon={<Home />}
          onClick={() => router.push('/')}
          fullWidth
        >
          Return to Homepage
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        {/* Ikona sukcesu */}
        <Box sx={{ mb: 3 }}>
          <CheckCircle 
            sx={{ 
              fontSize: 80, 
              color: 'success.main',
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
            background: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700
          }}
        >
          Payment Completed Successfully! 🎉
        </Typography>

        {/* Opis */}
        <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
          Thank you for your payment. Your booking has been confirmed.
        </Typography>

        {/* Szczegóły płatności */}
        <Box sx={{ 
          bgcolor: 'grey.50', 
          p: 3, 
          borderRadius: 2, 
          mb: 3,
          textAlign: 'left'
        }}>
          <Typography variant="h6" gutterBottom>
            Payment Details:
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{
              wordBreak: 'break-all',
              overflowWrap: 'break-word',
              fontFamily: 'monospace',
              backgroundColor: 'rgba(0,0,0,0.05)',
              padding: 1,
              borderRadius: 1,
              border: '1px solid rgba(0,0,0,0.1)'
            }}
          >
            <strong>Session ID:</strong><br />
            {sessionId}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Status:</strong> Paid ✅
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Date:</strong> {new Date().toLocaleDateString('en-US')}
          </Typography>
        </Box>

        {/* Informacja o emailu */}
        <Alert 
          severity="info" 
          icon={<Email />}
          sx={{ mb: 3 }}
        >
          <Typography variant="body2">
            <strong>Confirmation has been sent to your email!</strong><br />
            Check your inbox within a few minutes.
          </Typography>
        </Alert>

        {/* Przyciski akcji */}
        <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
          <Button
            variant="contained"
            startIcon={<Home />}
            onClick={() => router.push('/')}
            sx={{ flex: 1 }}
          >
            Return to Homepage
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => window.print()}
            sx={{ flex: 1 }}
          >
            Print Confirmation
          </Button>
        </Box>

        {/* Dodatkowe informacje */}
        <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary">
            If you have any questions, contact us:<br />
            📧 contact@yourhotel.com<br />
            📞 +1 555 123 4567
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}
