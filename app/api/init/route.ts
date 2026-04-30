import { NextRequest, NextResponse } from 'next/server';
import { initializeSampleData } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    await initializeSampleData();
    return NextResponse.json(
      { message: 'Sample data initialized successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to initialize sample data' },
      { status: 500 }
    );
  }
}
