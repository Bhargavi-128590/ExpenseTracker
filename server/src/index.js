import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const { MONGODB_URI, JWT_SECRET, PORT = 5000 } = process.env;

if (!MONGODB_URI || !JWT_SECRET) {
  console.error('Missing MONGODB_URI or JWT_SECRET. Copy server/.env.example to server/.env and fill it in.');
  process.exit(1);
}

try {
  await connectDB(MONGODB_URI);
  createApp().listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not start the server:', err.message);
  process.exit(1);
}
