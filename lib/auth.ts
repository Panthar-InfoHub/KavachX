import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient, type Db } from "mongodb";

type BetterAuthInstance = ReturnType<typeof createBetterAuth>;

function createBetterAuth(db: Db, client: MongoClient) {
  return betterAuth({
    database: mongodbAdapter(db, { client }),
    secret:
      process.env.BETTER_AUTH_SECRET ||
      "47a8276cc132f05213112fa5d6d74479bb33226dd1ee16dc84860496304fd4c0",
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
    emailAndPassword: {
      enabled: true,
    },
  });
}

// Cache the MongoClient, Better Auth instance, and admin seed state across Next.js hot-reloads
declare global {
  var _authMongoClient: MongoClient | undefined;
  var _authMongoUri: string | undefined;
  var _authInstance: BetterAuthInstance | undefined;
  var _authAdminSeedPromise: Promise<void> | undefined;
}

function getOrCreateAuth(): {
  db: Db;
  auth: BetterAuthInstance;
} {
  const mongodbUri = process.env.MONGODB_URI;

  if (!mongodbUri) {
    throw new Error(
      "Please define the MONGODB_URI environment variable inside .env or .env.local"
    );
  }

  // Recreate cached client/auth if MONGODB_URI changed (e.g., across tests)
  if (!globalThis._authMongoClient || globalThis._authMongoUri !== mongodbUri) {
    globalThis._authMongoClient = new MongoClient(mongodbUri);
    globalThis._authMongoUri = mongodbUri;
    globalThis._authInstance = undefined;
    globalThis._authAdminSeedPromise = undefined;
  }

  const client = globalThis._authMongoClient;
  const db = client.db();

  if (!globalThis._authInstance) {
    globalThis._authInstance = createBetterAuth(db, client);
  }

  return { db, auth: globalThis._authInstance };
}

export async function seedAdminUser() {
  const { db, auth } = getOrCreateAuth();
  const adminEmail = process.env.ADMIN_EMAIL || "devranjeetq@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Hsejar@420";

  if (!adminEmail || !adminPassword) return;

  // Check if admin user already exists in the database
  const usersCollection = db.collection("user");
  const existing = await usersCollection.findOne({
    email: adminEmail.toLowerCase(),
  });

  if (!existing) {
    try {
      await auth.api.signUpEmail({
        body: {
          email: adminEmail,
          password: adminPassword,
          name: "Admin",
        },
      });
    } catch {
      // Ignore if user already exists
    }
  }
}

export async function getAuth(): Promise<BetterAuthInstance> {
  const { auth } = getOrCreateAuth();

  if (!globalThis._authAdminSeedPromise) {
    globalThis._authAdminSeedPromise = seedAdminUser().catch((error) => {
      globalThis._authAdminSeedPromise = undefined;
      throw error;
    });
  }

  await globalThis._authAdminSeedPromise;
  return auth;
}
