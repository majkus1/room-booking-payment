import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

/**
 * Next.js 15 API Route Handler
 * 
 * Prawdziwe połączenie z bazą danych PostgreSQL przez Prisma
 */

/**
 * GET /api/hotels
 * Zwraca listę wszystkich pokoi w Grand Hotel Warsaw z bazy danych
 */
export async function GET() {
  try {
    // Pobierz wszystkie pokoje z bazy danych
    const rooms = await prisma.room.findMany({
      orderBy: {
        pricePerNight: 'asc', // Sortuj od najtańszych
      },
    });

    // Symulacja opóźnienia API (opcjonalne)
    await new Promise((resolve) => setTimeout(resolve, 200));

    return NextResponse.json(rooms);
  } catch (error) {
    console.error('Błąd podczas pobierania pokoi:', error);
    return NextResponse.json(
      { error: 'Błąd podczas pobierania pokoi' },
      { status: 500 }
    );
  }
}

