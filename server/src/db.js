import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let memoryServer = null;

/**
 * Connect to MongoDB.
 *  - If MONGODB_URI is set, connect to that MongoDB instance.
 *  - Otherwise start an embedded MongoDB server (mongodb-memory-server) that stores
 *    its data in server/data/db, so the demo runs with a single command.
 */
export async function connectDB(uri) {
  const target = uri || process.env.MONGODB_URI;
  if (target) {
    await mongoose.connect(target);
    return { uri: target, mode: 'external' };
  }
  const dbPath = process.env.MONGODB_DATA || path.resolve(__dirname, '..', 'data', 'db');
  fs.mkdirSync(dbPath, { recursive: true });
  memoryServer = await MongoMemoryServer.create({
    instance: { dbPath, storageEngine: 'wiredTiger' },
  });
  const memUri = memoryServer.getUri('edusaathi');
  await mongoose.connect(memUri);
  return { uri: memUri, mode: 'embedded' };
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
