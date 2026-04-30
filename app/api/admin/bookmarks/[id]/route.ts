import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, extractToken, requireAdmin } from '@/lib/auth';
import {
  getBookmarkByIdAdmin,
  updateBookmarkAdmin,
  deleteBookmarkAdmin,
} from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    const payload = verifyToken(token || '');

    if (!requireAdmin(payload)) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const bookmark = getBookmarkByIdAdmin(params.id);
    if (!bookmark) {
      return NextResponse.json(
        { error: 'Bookmark not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ bookmark }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    const payload = verifyToken(token || '');

    if (!requireAdmin(payload)) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { url, description } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: 'url is required' },
        { status: 400 }
      );
    }

    const existingBookmark = getBookmarkByIdAdmin(params.id);
    if (!existingBookmark) {
      return NextResponse.json(
        { error: 'Bookmark not found' },
        { status: 404 }
      );
    }

    const updatedBookmark = {
      ...existingBookmark,
      url,
      description: description || '',
    };

    const success = updateBookmarkAdmin(updatedBookmark);
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update bookmark' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Bookmark updated', bookmark: updatedBookmark },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractToken(req.headers.get('authorization'));
    const payload = verifyToken(token || '');

    if (!requireAdmin(payload)) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const success = deleteBookmarkAdmin(params.id);
    if (!success) {
      return NextResponse.json(
        { error: 'Bookmark not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Bookmark deleted' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
