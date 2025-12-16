const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 데이터베이스 초기화
db.init();

// 게시글 목록 조회
app.get('/api/posts', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  db.getAllPosts(limit, offset, (err, posts) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    db.getTotalCount((err, count) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        posts,
        pagination: {
          page,
          limit,
          total: count,
          totalPages: Math.ceil(count / limit)
        }
      });
    });
  });
});

// 게시글 상세 조회
app.get('/api/posts/:id', (req, res) => {
  const id = req.params.id;
  db.getPostById(id, (err, post) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!post) {
      return res.status(404).json({ error: '게시글을 찾을 수 없습니다.' });
    }
    res.json(post);
  });
});

// 게시글 작성
app.post('/api/posts', (req, res) => {
  const { title, content, author } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ error: '제목과 내용은 필수입니다.' });
  }

  const post = {
    title,
    content,
    author: author || '익명'
  };

  db.createPost(post, (err, id) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id, message: '게시글이 작성되었습니다.' });
  });
});

// 게시글 수정
app.put('/api/posts/:id', (req, res) => {
  const id = req.params.id;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: '제목과 내용은 필수입니다.' });
  }

  db.updatePost(id, { title, content }, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: '게시글이 수정되었습니다.' });
  });
});

// 게시글 삭제
app.delete('/api/posts/:id', (req, res) => {
  const id = req.params.id;
  db.deletePost(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: '게시글이 삭제되었습니다.' });
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: '서버가 정상적으로 동작 중입니다.' });
});

app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});

