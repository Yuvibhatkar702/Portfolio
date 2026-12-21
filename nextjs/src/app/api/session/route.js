import { NextResponse } from 'next/server';
import { allowed, validKey, configured, cookie, cookieOptions, duration, newToken, sessionId } from '@/lib/admin.mjs';
import { guard, reject, sessions } from '@/lib/guard';

function answer(value, maxAge) {
  const res = NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(cookie, value, { ...cookieOptions, maxAge });
  return res;
}

export async function GET(req) {
  return (await guard(req)) || Response.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req) {
  if (!allowed(req)) return reject(403);
  if (!configured()) return reject(503);
  if (!req.headers.get('content-type')?.startsWith('application/json') ||
      Number(req.headers.get('content-length')) > 512) return reject(400);
  const data = await req.json().catch(() => null);
  if (!validKey(data?.key)) return reject();
  try {
    const store = await sessions();
    await store.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    const token = newToken();
    await store.insertOne({ _id: sessionId(token), expiresAt: new Date(Date.now()+duration*1000) });
    return answer(token, duration);
  } catch { return reject(503); }
}

export async function DELETE(req) {
  if (!allowed(req)) return reject(403);
  const token = req.cookies.get(cookie)?.value;
  try {
    if (token) await (await sessions()).deleteOne({ _id: sessionId(token) });
    return answer('', 0);
  } catch { return reject(503); }
}
