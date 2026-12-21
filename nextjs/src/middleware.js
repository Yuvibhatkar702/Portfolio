import { NextResponse } from 'next/server';

export function middleware(request) {
  const origin = request.headers.get('origin');
  const trusted = process.env.NEXT_PUBLIC_DASHBOARD_URL ||
    (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3001');
  const preflight = request.method === 'OPTIONS';
  const response = preflight ? new NextResponse(null, { status: 204 }) : NextResponse.next();
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.append('Vary', 'Origin');
  if (origin && origin === trusted) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, X-Portfolio-Admin');
  }
  return response;
}
export const config = { matcher: '/api/:path*' };
