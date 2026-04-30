import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import {
  hashPassword,
  generateToken,
} from '@/lib/auth';
import { getUserByEmail, getUsers, saveUsers } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required' },
        { status: 400 }
      );
    }

    if (getUserByEmail(email)) {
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
    };

    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    const token = generateToken({ 
      userId: newUser.id, 
      email: newUser.email,
      isAdmin: false
    });

    return NextResponse.json(
      { message: 'User registered successfully', token },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
