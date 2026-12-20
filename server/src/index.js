import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { connectDB, disconnectDB } from './db.js';
import { ensureSeeded } from './seed.js';
import { isLLMEnabled } from './services/llm.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const PORT = Number(process.env.PORT) || 3000;

async function main() {
  const conn = await connectDB();
  const seed = await ensureSeeded();
  const app = createApp();

  app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('  EduSaathi backend is running');
    console.log(`  → http://localhost:${PORT}`);
    console.log(`  Database : MongoDB (${conn.mode === 'embedded' ? 'embedded, data in server/data/db' : 'MONGODB_URI'})`);
    console.log(`  AI tutor : ${isLLMEnabled() ? `OpenAI-compatible model (${process.env.OPENAI_MODEL || 'gpt-4o-mini'})` : 'demo mode (built-in knowledge base)'}`);
    if (seed && !seed.skipped) {
      console.log(`  Seeded   : ${seed.courses} courses, ${seed.questions} questions, demo student + admin`);
    }
    console.log('  Demo login: demo@edusaathi.app / Demo@1234   ·   admin@edusaathi.app / Admin@1234');
    console.log('');
  });
}

main().catch((err) => {
  console.error('Failed to start EduSaathi:', err);
  process.exit(1);
});

async function shutdown(signal) {
  console.log(`\n${signal} received — shutting down EduSaathi…`);
  try {
    await disconnectDB();
  } catch (err) {
    console.error('Error while closing the database:', err.message);
  }
  process.exit(0);
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
