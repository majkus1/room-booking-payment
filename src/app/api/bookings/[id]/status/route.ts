import { NextResponse } from 'next/server';
import { checkBookingStatus } from '@/lib/bookingStatus';

/**
 * GET /api/bookings/[id]/status
 * Sprawdza status rezerwacji w bazie danych
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const booking = await checkBookingStatus(id);
    
    if (!booking) {
      return NextResponse.json(
        { error: 'Rezerwacja nie została znaleziona' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      booking,
    });
    
  } catch (error) {
    console.error('Błąd podczas sprawdzania statusu rezerwacji:', error);
    return NextResponse.json(
      { error: 'Błąd serwera' },
      { status: 500 }
    );
  }
}
