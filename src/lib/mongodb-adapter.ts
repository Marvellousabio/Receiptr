import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('[ERROR] MONGODB_URI environment variable is not defined');
  console.error('[HINT] Please create a .env.local file with MONGODB_URI=your-mongodb-connection-string');
  console.error('[HINT] Copy .env.example to .env.local and fill in your values');
}

console.log('[DEBUG] MongoDB Adapter - Using connection string:', uri ? uri.replace(/:([^@]+)@/, ':****@') : 'NOT SET');

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

// Extend global to include mongo client promise
declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// Only create the client if URI is available
if (uri) {
  if (process.env.NODE_ENV === 'development') {
    // In development mode, use a global variable so that the value
    // is preserved across module reloads caused by HMR (Hot Module Replacement).
    if (!global._mongoClientPromise) {
      console.log('[DEBUG] Creating new MongoDB client connection...');
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect().catch(err => {
        console.error('[DEBUG] MongoDB connection error:', err.message);
        throw err;
      });
    }
    clientPromise = global._mongoClientPromise;
  } else {
    // In production mode, it's best to not use a global variable.
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
} else {
  // Graceful degradation: create a dummy promise that will fail gracefully
  // This allows the app to start for static pages while API routes will fail with a clear error
  clientPromise = Promise.reject(new Error('MONGODB_URI environment variable is not defined. Please check your .env.local file.'));
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise;
