import { NextResponse } from 'next/server';
import { getClientStatus, initializeWhatsAppClient } from '@/lib/whatsapp-client';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    initializeWhatsAppClient();
    const status = getClientStatus();
    return NextResponse.json(status);
  } catch (error) {
    console.error('Error getting WhatsApp status:', error);
    return NextResponse.json(
      { error: 'Failed to get WhatsApp status' },
      { status: 500 }
    );
  }
}
