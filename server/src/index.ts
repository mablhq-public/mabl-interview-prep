import express from 'express';
import cors from 'cors';
import db from './db';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get message
app.get('/api/message', (req, res) => {
  const row = db.prepare('SELECT text FROM messages LIMIT 1').get() as { text: string } | undefined;
  res.json({ message: row?.text ?? 'No message found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
