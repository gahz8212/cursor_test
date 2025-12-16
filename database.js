const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = process.env.DB_PATH || path.join(__dirname, "board.db");

let db;

const init = () => {
  db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
      console.error("데이터베이스 연결 오류:", err.message);
      return;
    }
    console.log("SQLite 데이터베이스에 연결되었습니다.");
  });

  // 게시글 테이블 생성
  db.run(
    `CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT DEFAULT '익명',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
    (err) => {
      if (err) {
        console.error("테이블 생성 오류:", err.message);
      } else {
        console.log("posts 테이블이 준비되었습니다.");
      }
    }
  );
};

const getAllPosts = (limit, offset, callback) => {
  const query = `SELECT * FROM posts ORDER BY created_at DESC LIMIT ? OFFSET ?`;
  db.all(query, [limit, offset], callback);
};

const getPostById = (id, callback) => {
  const query = `SELECT * FROM posts WHERE id = ?`;
  db.get(query, [id], callback);
};

const createPost = (post, callback) => {
  const query = `INSERT INTO posts (title, content, author) VALUES (?, ?, ?)`;
  db.run(query, [post.title, post.content, post.author], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, this.lastID);
  });
};

const updatePost = (id, post, callback) => {
  const query = `UPDATE posts SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  db.run(query, [post.title, post.content, id], callback);
};

const deletePost = (id, callback) => {
  const query = `DELETE FROM posts WHERE id = ?`;
  db.run(query, [id], callback);
};

const getTotalCount = (callback) => {
  const query = `SELECT COUNT(*) as count FROM posts`;
  db.get(query, [], (err, row) => {
    if (err) {
      return callback(err);
    }
    callback(null, row.count);
  });
};

module.exports = {
  init,
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getTotalCount,
};
