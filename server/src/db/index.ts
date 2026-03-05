import Database from 'better-sqlite3';
import { initializeDatabase, seedDatabase } from './schema';

// Create in-memory database
const db = new Database(':memory:');

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize schema and seed data
initializeDatabase(db);
seedDatabase(db);

export default db;
