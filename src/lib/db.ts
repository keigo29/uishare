// better-sqlite3 をインポート
import Database from 'better-sqlite3';

// 新しい Database("data.sqlite") を作成
const db = new Database('data.sqlite');


// コンポーネントデータベーステーブル設計
const componentBaseTable =  `CREATE TABLE IF NOT EXISTS components(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  category TEXT,
  description TEXT,
  code TEXT,
  style TEXT,
  image TEXT,  
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
 );`


const userTable = `CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  category TEXT,
  description TEXT,
  code TEXT,
  style TEXT,
  image TEXT,  
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
 );`

db.exec(componentBaseTable);
db.exec(userTable);


// 他ファイルで使えるようにエクスポート
export{ db };