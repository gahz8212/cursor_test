import React from 'react'

const PostDetail = ({ post, onEdit, onDelete, onClose }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{post.title}</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="post-meta">
          <span>작성자: {post.author}</span>
          <span>작성일: {formatDate(post.created_at)}</span>
          {post.updated_at !== post.created_at && (
            <span>수정일: {formatDate(post.updated_at)}</span>
          )}
        </div>
        <div className="post-content">{post.content}</div>
        <div className="actions" style={{ marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={onEdit}>
            수정
          </button>
          <button className="btn btn-danger" onClick={onDelete}>
            삭제
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  )
}

export default PostDetail

