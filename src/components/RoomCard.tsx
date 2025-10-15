'use client';

import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Button,
  Rating,
  Stack,
  Divider,
} from '@mui/material';
import { Euro, People, Square, Bed } from '@mui/icons-material';
import { Room } from '@/schemas/bookingSchema';
import { useState } from 'react';
import { BookingDialog } from './BookingDialog';

/**
 * SOLID Principles:
 * - Single Responsibility: wyświetla tylko kartę pokoju
 * - Open/Closed: można rozszerzyć przez props bez modyfikacji
 * - Interface Segregation: przyjmuje tylko potrzebne dane (room)
 */
interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <Card 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          borderRadius: 3,
          overflow: 'hidden',
          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
          border: '1px solid rgba(102, 126, 234, 0.1)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.02)',
            boxShadow: '0 25px 50px rgba(102, 126, 234, 0.25)',
            border: '1px solid rgba(102, 126, 234, 0.3)',
          },
        }}
      >
        <CardMedia
          component="img"
          height="220"
          image={room.imageUrl}
          alt={room.name}
          sx={{ 
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            }
          }}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ mb: 2 }}>
            <Typography 
              variant="h5" 
              component="h2" 
              gutterBottom
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.01em'
              }}
            >
              {room.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Rating 
                value={room.rating} 
                readOnly 
                size="small" 
                sx={{
                  '& .MuiRating-iconFilled': {
                    color: '#ffd700',
                  }
                }}
              />
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {room.rating} / 5
              </Typography>
            </Box>
            <Chip 
              label={room.roomType} 
              sx={{ 
                mb: 1,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                }
              }}
            />
          </Box>

          <Typography 
            variant="body2" 
            color="text.secondary" 
            paragraph
            sx={{ flexGrow: 1 }}
          >
            {room.description}
          </Typography>

          {/* Room Details */}
          <Box sx={{ mb: 2 }}>
            <Stack direction="row" spacing={2} sx={{ mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <People fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Square fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {room.size}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Bed fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {room.bedType}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {room.amenities.slice(0, 3).map((amenity) => (
                <Chip 
                  key={amenity} 
                  label={amenity} 
                  size="small" 
                  variant="outlined"
                />
              ))}
              {room.amenities.length > 3 && (
                <Chip 
                  label={`+${room.amenities.length - 3}`}
                  size="small" 
                  variant="outlined"
                  color="secondary"
                />
              )}
            </Stack>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Euro fontSize="small" sx={{ color: 'primary.main' }} />
              <Typography variant="h6" color="primary.main">
                {room.pricePerNight}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                / night
              </Typography>
            </Box>
            
            <Button 
              variant="contained" 
              size="small"
              onClick={() => setDialogOpen(true)}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 600,
                px: 3,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                }
              }}
            >
              Book Now
            </Button>
          </Box>
        </CardContent>
      </Card>

      <BookingDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        room={room}
      />
    </>
  );
}
