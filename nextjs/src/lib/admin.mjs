import { createHash, timingSafeEqual, randomBytes } from 'node:crypto';

export const digest = value => createHash('sha256').update(value).digest('hex');
export const duration = 8 * 3600;
export const production = process.env.NODE_ENV === 'production';
export const cookie = production ? '__Host-portfolio' : 'portfolio-dev';
export const cookieOptions = {
  httpOnly: true, secure: production, sameSite: 'strict', path: '/', maxAge: duration,
};
export function allowed(request) {
  const expected = process.env.NEXT_PUBLIC_DASHBOARD_URL || (production ? '' : 'http://localhost:3001');
  return !!expected && request.headers.get('origin') === expected &&
    request.headers.get('x-portfolio-admin') === '1';
}
export function configured() {
  return /^[a-f0-9]{64}$/.test(process.env.ADMIN_KEY_SHA256 || '');
}
export function validKey(key) {
  return configured() && typeof key === 'string' && /^[A-Za-z0-9_-]{43}$/.test(key) &&
    timingSafeEqual(Buffer.from(digest(key),'hex'),Buffer.from(process.env.ADMIN_KEY_SHA256,'hex'));
}
export const newToken = () => randomBytes(32).toString('base64url');
export const sessionId = token => digest(process.env.ADMIN_KEY_SHA256 + ':' + token);
export async function authorized(req, sessions) {
  const token = req.cookies.get(cookie)?.value;
  if (!configured() || !allowed(req) || !/^[A-Za-z0-9_-]{43}$/.test(token || '')) return false;
  return !!(await (await sessions()).findOne({ _id: sessionId(token), expiresAt: { $gt: new Date() } }));
}
