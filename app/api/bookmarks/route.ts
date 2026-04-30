import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { extractToken, verifyToken } from '@/lib/auth';
import {
  getBookmarksByUserId,
  addBookmark,
  getBookmarkById,
  updateBookmark as dbUpdateBookmark,
  deleteBookmark as dbDeleteBookmark,
} from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const page = parseInt(req.nextUrl.searchParams.get('page') || '1');
    const pageSize = parseInt(req.nextUrl.searchParams.get('pageSize') || '10');

    const { bookmarks, total } = getBookmarksByUserId(payload.userId, page, pageSize);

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
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { url, description } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    const bookmark = {
      id: randomUUID(),
      userId: payload.userId,
      url,
      description: description || undefined,
      dateCreated: new Date().toISOString(),
    };

    addBookmark(bookmark);

    return NextResponse.json(bookmark, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
