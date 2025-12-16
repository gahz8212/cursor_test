import React, { useState, useEffect } from 'react'

const PostForm = ({ post, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')

  useEffect(() => {
    if (post) {
      setTitle(post.title || '')
      setContent(post.content || '')
      setAuthor(post.author || '')
    }
  }, [post])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 입력해주세요.')
      return
    }
    onSubmit({ title, content, author: author || '익명' })
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '20px' }}>
        {post ? '게시글 수정' : '새 게시글 작성'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>제목 *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력하세요"
            required
          />
        </div>
        <div className="form-group">
          <label>작성자</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="작성자 (선택사항, 기본값: 익명)"
          />
        </div>
        <div className="form-group">
          <label>내용 *</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력하세요"
            required
          />
        </div>
        <div className="actions">
          <button type="submit" className="btn btn-success">
            {post ? '수정하기' : '작성하기'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            취소
          </button>
        </div>
      </form>
    </div>
  )
}

export default PostForm

