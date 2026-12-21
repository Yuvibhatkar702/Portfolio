import { connectDB } from './mongodb';
import { authorized } from './admin.mjs';

export async function sessions() {
  const db = (await connectDB()).connection.db;
  return db.collection('portfolioAdminSessions');
}
export const reject = (status = 401) => Response.json({ success: false }, {
  status, headers: { 'Cache-Control': 'no-store' },
});
export async function guard(request) {
  try {
    if (!(await authorized(request, sessions))) return reject();
    return null;
  } catch { return reject(503); }
}
