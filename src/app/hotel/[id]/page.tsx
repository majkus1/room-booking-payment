import { Container, Typography, Box, Chip, Stack, Rating, Paper } from '@mui/material';
import { LocationOn, Euro } from '@mui/icons-material';
import { notFound } from 'next/navigation';

/**
 * DEMONSTRACJA SSG (Static Site Generation)
 * 
 * Next.js 15 może pre-renderować strony w czasie budowania.
 * Używamy generateStaticParams do wygenerowania statycznych ścieżek.
 */

// Mock data (w prawdziwej aplikacji z bazy danych)
const mockHotels = [
  {
    id: 1,
    name: 'Grand Hotel Warsaw',
    description: 'Luksusowy hotel w sercu Warszawy z widokiem na Pałac Kultury. Eleganckie wnętrza i doskonała obsługa. Oferujemy przestronne pokoje z klimatyzacją, szybkim WiFi i wygodnymi łóżkami. Nasza restauracja serwuje dania kuchni polskiej i międzynarodowej.',
    pricePerNight: 250,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Basen', 'Spa', 'Restauracja', 'Parking', 'Klimatyzacja', 'Room Service'],
    location: 'Warszawa, Centrum',
  },
  {
    id: 2,
    name: 'Seaside Resort Gdańsk',
    description: 'Piękny resort nad morzem z prywatną plażą. Idealne miejsce na relaks i odpoczynek od miejskiego zgiełku.',
    pricePerNight: 180,
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Plaża', 'Restauracja', 'Bar'],
    location: 'Gdańsk, Wybrzeże',
  },
];

/**
 * generateStaticParams - Next.js 15
 * Generuje statyczne ścieżki w czasie BUILD
 * Odpowiednik getStaticPaths z Pages Router
 */
export async function generateStaticParams() {
  // W prawdziwej aplikacji: fetch z API/database
  return mockHotels.map((hotel) => ({
    id: hotel.id.toString(),
  }));
}

/**
 * Strona szczegółów hotelu
 * Renderowana jako STATIC PAGE (SSG) w czasie budowania
 */
export default async function HotelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotelId = parseInt(id);
  
  // W prawdziwej aplikacji: fetch z API/database
  const hotel = mockHotels.find((h) => h.id === hotelId);

  if (!hotel) {
    notFound(); // Next.js 404 page
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={2} sx={{ p: 4 }}>
        {/* Hero Image */}
        <Box
          component="img"
          src={hotel.imageUrl}
          alt={hotel.name}
          sx={{
            width: '100%',
            height: 400,
            objectFit: 'cover',
            borderRadius: 2,
            mb: 3,
          }}
        />

        {/* Hotel Info */}
        <Typography variant="h3" component="h1" gutterBottom>
          {hotel.name}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2 }}>
          <Rating value={hotel.rating} readOnly precision={0.1} />
          <Typography variant="body2" color="text.secondary">
            {hotel.rating} / 5
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="body1" color="text.secondary">
            {hotel.location}
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
          {hotel.description}
        </Typography>

        {/* Amenities */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Udogodnienia
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {hotel.amenities.map((amenity) => (
              <Chip key={amenity} label={amenity} color="primary" variant="outlined" />
            ))}
          </Stack>
        </Box>

        {/* Price */}
        <Box
          sx={{
            mt: 4,
            p: 3,
            bgcolor: 'primary.50',
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">
              Cena za noc od
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <Euro sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="h4" color="primary.main">
                {hotel.pricePerNight}
              </Typography>
            </Box>
          </Box>
          
          <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 300 }}>
            💡 Ta strona została wygenerowana statycznie (SSG) w czasie budowania aplikacji
            dla lepszej wydajności i SEO.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

/**
 * Metadata dla SEO (Next.js 15)
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotelId = parseInt(id);
  const hotel = mockHotels.find((h) => h.id === hotelId);

  if (!hotel) {
    return {
      title: 'Hotel nie znaleziony',
    };
  }

  return {
    title: `${hotel.name} - Hotel Booking`,
    description: hotel.description,
  };
}

