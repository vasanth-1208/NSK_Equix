import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "equix";

if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable.");
}

declare global {
  // eslint-disable-next-line no-var
  var __equixMongoClientPromise: Promise<MongoClient> | undefined;
}

const clientPromise =
  globalThis.__equixMongoClientPromise ||
  (globalThis.__equixMongoClientPromise = new MongoClient(uri).connect());

export async function getMongoDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(dbName);
}
