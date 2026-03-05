import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import { initializeDatabase, seedDatabase } from '../db/schema';

let db: Database.Database;

beforeEach(() => {
  db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  initializeDatabase(db);
  seedDatabase(db);
});

describe('Messages', () => {
  it('should return "Hello, World!" from the seeded database', () => {
    const row = db.prepare('SELECT text FROM messages LIMIT 1').get() as { text: string };
    expect(row.text).toBe('Hello, World!');
  });

  it('should have exactly one seeded message', () => {
    const count = db.prepare('SELECT COUNT(*) as count FROM messages').get() as { count: number };
    expect(count.count).toBe(1);
  });

  it('should not duplicate seed data when called twice', () => {
    seedDatabase(db);
    const count = db.prepare('SELECT COUNT(*) as count FROM messages').get() as { count: number };
    expect(count.count).toBe(1);
  });
});
