'use client';

import { useState } from 'react';
import { AppBar, Toolbar, Typography, Badge, IconButton, Box } from '@mui/material';
import { ShoppingCart, Hotel } from '@mui/icons-material';
import { useBookingStore } from '@/store/bookingStore';
import { BookingCart } from './BookingCart';

/**
 * SOLID Principle: Single Responsibility
 * Header odpowiada tylko za wyświetlanie górnej nawigacji
 */
export function Header() {
  const bookingsCount = useBookingStore((state) => state.bookings.length);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
          zIndex: 1300
        }}
      >
        <Toolbar>
          <Hotel sx={{ mr: 2 }} />
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1,
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.01em',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}
        >
          Your Hotel
        </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                display: { xs: 'none', sm: 'block' },
                color: 'white',
                fontWeight: 500
              }}
            >
              Bookings: {bookingsCount}
            </Typography>
            <IconButton color="inherit" onClick={() => setCartOpen(true)}>
              <Badge badgeContent={bookingsCount} color="error">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <BookingCart open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

