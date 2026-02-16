import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI!;

console.log('[DEBUG] MongoDB Adapter - Using connection string:', uri.replace(/:([^@]+)@/, ':****@'));

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!(global as any)._mongoClientPromise) {
    console.log('[DEBUG] Creating new MongoDB client connection...');
    client = new MongoClient(uri, options);
    (global as any)._mongoClientPromise = client.connect().catch(err => {
      console.error('[DEBUG] MongoDB connection error:', err.message);
      throw err;
    });
  }
  clientPromise = (global as any)._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise;