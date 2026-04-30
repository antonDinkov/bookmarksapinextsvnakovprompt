import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, extractToken, requireAdmin, hashPassword } from '@/lib/auth';
import {
  getUserById,
  updateUser,
  deleteUser,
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

    const user = getUserById(params.id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          isAdmin: user.isAdmin || false,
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

    const { email, password, isAdmin } = await req.json();

    const existingUser = getUserById(params.id);
    if (!existingUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const updatedUser = {
      ...existingUser,
      email: email || existingUser.email,
      password: password
        ? await hashPassword(password)
        : existingUser.password,
      isAdmin: isAdmin !== undefined ? isAdmin : existingUser.isAdmin,
    };

    const success = updateUser(updatedUser);
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update user' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: 'User updated',
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          isAdmin: updatedUser.isAdmin,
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

    const success = deleteUser(params.id);
    if (!success) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'User deleted' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
