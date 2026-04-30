import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { verifyToken, extractToken, requireAdmin } from '@/lib/auth';
import {
  getAllBookmarks,
  addBookmarkAdmin,
} from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    const payload = verifyToken(token || '');

    if (!requireAdmin(payload)) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const page = parseInt(req.nextUrl.searchParams.get('page') || '1', 10);
    const pageSize = parseInt(
      req.nextUrl.searchParams.get('pageSize') || '10',
      10
    );

    const { bookmarks, total } = getAllBookmarks(page, pageSize);
    return NextResponse.json(
      {
        bookmarks,
        pagination: {
          page,
          pageSize,
          total,
          pages: Math.ceil(total / pageSize),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    const payload = verifyToken(token || '');

    if (!requireAdmin(payload)) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { userId, url, description } = await req.json();

    if (!userId || !url) {
      return NextResponse.json(
        { error: 'userId and url are required' },
        { status: 400 }
      );
    }

    const bookmark = {
      id: randomUUID(),
      userId,
      url,
      description: description || '',
      dateCreated: new Date().toISOString(),
    };

    addBookmarkAdmin(bookmark);

    return NextResponse.json(
      { message: 'Bookmark created', bookmark },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
