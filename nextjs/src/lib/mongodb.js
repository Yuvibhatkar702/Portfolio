import dns from 'node:dns';
import mongoose from 'mongoose';

// Windows/ISP DNS servers often refuse MongoDB Atlas SRV lookups (querySrv ECONNREFUSED).
// Fallback to public DNS resolvers for SRV resolution when connecting.
try {
  const current = dns.getServers();
  if (!current.includes('8.8.8.8') && !current.includes('1.1.1.1')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
} catch {
  // Ignore if environment forbids changing DNS servers
}

const cached = global._mongoose || (global._mongoose = { conn: null, promise: null });

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
