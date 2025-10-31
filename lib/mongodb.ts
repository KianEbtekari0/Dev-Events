/**
 * lib/mongodb.ts
 *
 * Typed Mongoose connection helper for Next.js.
 * - Uses a global cache to avoid creating multiple connections during development (HMR).
 * - Returns the mongoose instance once connected.
 *
 * Usage:
 *   import connectToDatabase from '@/lib/mongodb';
 *   await connectToDatabase();
 */

import mongoose from 'mongoose';

// Prefer MONGODB_URI, fall back to MONGO_URI for flexibility.
const MONGODB_URI = process.env.MONGODB_URI ?? process.env.MONGO_URI ?? '';

if (!MONGODB_URI) {
  // Fail fast: clearly tell the developer what's missing.
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

// Shape of the cache object we'll store on the global object.
type MongooseCache = {
  conn: typeof mongoose | null;
  // Promise that resolves to mongoose when a connection attempt is in progress.
  promise: Promise<typeof mongoose> | null;
};

// Extend the globalThis to include our cache. This keeps the cache across
// module reloads in Next.js development (HMR), preventing multiple connections.
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

// Initialize the cache if it doesn't exist yet.
if (!global.mongooseCache) {
  global.mongooseCache = { conn: null, promise: null };
}

/**
 * Connect to MongoDB using Mongoose.
 * Caches the connection on the global object to avoid reconnecting on HMR.
 *
 * Returns the mongoose instance once connected. Throws if MONGODB_URI is missing.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  // Return cached connection if available.
  if (global.mongooseCache!.conn) {
    return global.mongooseCache!.conn!;
  }

  // If a connection is already being established, wait for it.
  if (!global.mongooseCache!.promise) {
    // Mongoose v6+ has sensible defaults; only set options you need.
    const options: mongoose.ConnectOptions = {
      // Do not buffer commands when disconnected. Adjust for your use-case.
      bufferCommands: false,
    };

    // Store the connection promise so concurrent calls reuse it.
    global.mongooseCache!.promise = mongoose
      .connect(MONGODB_URI, options)
      .then(() => {
        // Once connected, keep the mongoose instance in conn.
        global.mongooseCache!.conn = mongoose;
        return mongoose;
      });
  }

  // Await the in-progress connection (or the one just created) and return it.
  await global.mongooseCache!.promise;
  return global.mongooseCache!.conn!;
}

export default connectToDatabase;
