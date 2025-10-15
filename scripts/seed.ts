import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const roomsData = [
  {
    name: 'Deluxe Suite',
    description: 'Luxury apartment with panoramic city views. Spacious living room, bedroom and bathroom with jacuzzi.',
    pricePerNight: 450,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Jacuzzi', 'Minibar', 'Balcony', 'Room Service'],
    roomType: 'Suite',
    size: '65 m²',
    maxGuests: 4,
    bedType: 'King Size',
  },
  {
    name: 'Executive Room',
    description: 'Elegant business room with spacious desk and city center views. Perfect for business travelers.',
    pricePerNight: 320,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Desk', 'Minibar', 'Express Check-in'],
    roomType: 'Executive',
    size: '45 m²',
    maxGuests: 2,
    bedType: 'Queen Size',
  },
  {
    name: 'Standard Double',
    description: 'Cozy double room with modern amenities. Excellent value for money.',
    pricePerNight: 220,
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'TV', 'Bathroom', 'Air Conditioning'],
    roomType: 'Standard',
    size: '28 m²',
    maxGuests: 2,
    bedType: 'Double',
  },
  {
    name: 'Family Room',
    description: 'Spacious family room with extra space for children. Perfect for families with kids.',
    pricePerNight: 280,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'TV', 'Bathroom', 'Extra Bed', 'Air Conditioning'],
    roomType: 'Family',
    size: '35 m²',
    maxGuests: 4,
    bedType: 'Double + Sofa',
  },
  {
    name: 'Presidential Suite',
    description: 'Top-tier presidential suite with private terrace, living room and bedroom. Luxury at its finest.',
    pricePerNight: 650,
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Private Terrace', 'Jacuzzi', 'Minibar', 'Butler Service', 'Room Service'],
    roomType: 'Presidential',
    size: '120 m²',
    maxGuests: 6,
    bedType: 'King Size + Sofa',
  },
  {
    name: 'Single Room',
    description: 'Compact single room with all essential amenities. Perfect for solo travelers.',
    pricePerNight: 150,
    rating: 4.3,
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'TV', 'Bathroom', 'Air Conditioning'],
    roomType: 'Single',
    size: '18 m²',
    maxGuests: 1,
    bedType: 'Single',
  },
];

async function main() {
  console.log('🌱 Rozpoczynam migrację danych...');
  
  // Wyczyść istniejące dane
  await prisma.booking.deleteMany();
  await prisma.room.deleteMany();
  console.log('🗑️  Wyczyszczono istniejące dane');
  
  // Dodaj pokoje
  for (const roomData of roomsData) {
    await prisma.room.create({
      data: roomData,
    });
  }
  
  console.log(`✅ Dodano ${roomsData.length} pokoi do bazy danych`);
  console.log('🎉 Migracja zakończona pomyślnie!');
}

main()
  .catch((e) => {
    console.error('❌ Błąd podczas migracji:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
