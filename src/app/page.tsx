import { Container, Typography, Box } from '@mui/material';
import { RoomList } from '@/components/RoomList';
import { Header } from '@/components/Header';

/**
 * Główna strona aplikacji - używa SSR (Server-Side Rendering)
 * Next.js 15 domyślnie renderuje wszystkie komponenty po stronie serwera
 */
export default async function HomePage() {
  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ mt: 10, mb: 4, pt: 2 }}>
        <Box sx={{ 
          textAlign: 'center', 
          mb: 6,
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          borderRadius: 4,
          p: 6,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              letterSpacing: '-0.02em',
              mb: 3
            }}
          >
            Your Hotel
          </Typography>
          <Typography 
            variant="h5" 
            color="text.secondary" 
            paragraph
            sx={{
              fontWeight: 300,
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              lineHeight: 1.6,
              maxWidth: '700px',
              mx: 'auto'
            }}
          >
            Discover luxury and comfort in our carefully curated rooms. 
            Book your perfect stay with ease and elegance.
          </Typography>
        </Box>
        
        <RoomList />
      </Container>
    </>
  );
}

