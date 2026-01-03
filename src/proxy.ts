import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export async function proxy(req: NextRequest) {
  const cookieStore = cookies();
  const sessionCookie = (await cookieStore).get('next-auth.session-token');
 
  if (!sessionCookie) {

  return NextResponse.redirect(new URL('/login', req.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*',  '/admin'], // Only apply middleware to these pages
};


