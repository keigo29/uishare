import Database from 'better-sqlite3';
import path from 'path';

// DBファイルの位置を安定化
const db = new Database(path.join(process.cwd(), 'data.sqlite'));

// 推奨PRAGMA
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// 基本テーブル（既存DBがある場合も安全）
db.exec(`
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  image TEXT,
  style TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS components(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  category TEXT,
  description TEXT,
  code TEXT,
  style TEXT,
  image TEXT,
  user_id TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
`);


const ucols = db.prepare('PRAGMA table_info(users)').all() as { name: string }[];
if (!ucols.some(c => c.name === 'email')) {
  db.exec('ALTER TABLE users ADD COLUMN email TEXT;');
}

db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email);');

const ccols = db.prepare('PRAGMA table_info(components)').all() as { name: string }[];
if (!ccols.some(c => c.name === 'user_id')) {
  db.exec('ALTER TABLE components ADD COLUMN user_id INTEGER REFERENCES users(id);');
}

db.exec('CREATE INDEX IF NOT EXISTS idx_components_user_id ON components(user_id);');

export { db };