import mongoose from 'mongoose';

// Cache the connection across hot reloads in development.
// This avoids creating multiple connections.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cached: any = (global as any).mongooseCache;
if (!cached) {
  cached = (global as any).mongooseCache = { conn: null as typeof mongoose | null, promise: null as Promise<typeof mongoose> | null };
}

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Missing MONGODB_URI. Set it in your .env.local file.');
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { dbName: undefined });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
