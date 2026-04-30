import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { verifyToken, extractToken, requireAdmin, hashPassword } from '@/lib/auth';
import {
  getUsers,
  saveUsers,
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

    const users = getUsers().map((u) => ({
      id: u.id,
      email: u.email,
      isAdmin: u.isAdmin || false,
    }));

    return NextResponse.json(
      { users },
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

    const { email, password, isAdmin } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'email and password are required' },
        { status: 400 }
      );
    }

    const existingUser = getUsers().find((u) => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const newUser = {
      id: randomUUID(),
      email,
      password: hashedPassword,
      isAdmin: isAdmin || false,
    };

    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    return NextResponse.json(
      {
        message: 'User created',
        user: {
          id: newUser.id,
          email: newUser.email,
          isAdmin: newUser.isAdmin,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
