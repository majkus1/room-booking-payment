import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

/**
 * Next.js 15 Dynamic API Route
 * GET /api/hotels/[id]
 * 
 * Prawdziwe połączenie z bazą danych PostgreSQL przez Prisma
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const roomId = parseInt(id);
    
    if (isNaN(roomId)) {
      return NextResponse.json(
        { error: 'Nieprawidłowy ID pokoju' },
        { status: 400 }
      );
    }
    
    // Pobierz pokój z bazy danych
    const room = await prisma.room.findUnique({
      where: {
        id: roomId,
      },
    });
    
    if (!room) {
      return NextResponse.json(
        { error: 'Pokój nie został znaleziony' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(room);
  } catch (error) {
    console.error('Błąd podczas pobierania pokoju:', error);
    return NextResponse.json(
      { error: 'Błąd podczas pobierania pokoju' },
      { status: 500 }
    );
  }
}

