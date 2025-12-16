import React from 'react'

const PostList = ({ posts, onViewPost, pagination, onPageChange }) => {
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
    <div>
      {posts.length === 0 ? (
        <div className="card">
          <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
            작성된 게시글이 없습니다.
          </p>
        </div>
      ) : (
        <>
          {posts.map((post) => (
            <div key={post.id} className="card">
              <div
                className="post-title"
                onClick={() => onViewPost(post.id)}
                style={{ cursor: 'pointer' }}
              >
                {post.title}
              </div>
              <div style={{ color: '#666', marginBottom: '10px' }}>
                {post.content.length > 100
                  ? `${post.content.substring(0, 100)}...`
                  : post.content}
              </div>
              <div className="post-meta">
                <span>작성자: {post.author}</span>
                <span>{formatDate(post.created_at)}</span>
              </div>
            </div>
          ))}

          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => onPageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
              >
                이전
              </button>
              <span>
                {pagination.page} / {pagination.totalPages} (총 {pagination.total}개)
              </span>
              <button
                onClick={() => onPageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
              >
                다음
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default PostList

