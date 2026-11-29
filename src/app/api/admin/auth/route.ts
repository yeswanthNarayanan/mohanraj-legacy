import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'Mohanraj@Legacy2026';

function generateSessionToken(secret: string): string {
  const hash = crypto.createHmac('sha256', secret);
  // Token includes a date signature to allow automatic expiry verification
  const dateKey = new Date().toISOString().slice(0, 10);
  hash.update(`admin-session-${secret}-${dateKey}`);
  return hash.digest('hex');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { passcode } = body;

    if (!passcode || passcode !== ADMIN_SECRET) {
      return NextResponse.json(
        { success: false, error: 'Invalid admin credentials. Access denied.' },
        { status: 401 }
      );
    }

    const sessionToken = generateSessionToken(ADMIN_SECRET);

    const res = NextResponse.json({
      success: true,
      message: 'Admin authentication verified',
      token: sessionToken,
    });

    // Set secure HTTP-only cookie
    res.cookies.set('mohanraj_admin_token', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return res;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Authentication request failed' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const cookieToken = req.cookies.get('mohanraj_admin_token')?.value;
    const authHeader = req.headers.get('authorization')?.replace('Bearer ', '');
    const validToken = generateSessionToken(ADMIN_SECRET);

    const token = cookieToken || authHeader;

    if (token && token === validToken) {
      return NextResponse.json({ authenticated: true });
    }

    return NextResponse.json({ authenticated: false }, { status: 401 });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true, message: 'Admin logged out' });
  res.cookies.set('mohanraj_admin_token', '', {
    httpOnly: true,
    path: '/',
    maxAge: 0,
  });
  return res;
}
