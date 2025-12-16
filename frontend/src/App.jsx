import React, { useState, useEffect } from 'react'
import PostList from './components/PostList'
import PostForm from './components/PostForm'
import PostDetail from './components/PostDetail'
import { getPosts, createPost, updatePost, deletePost, getPost } from './services/api'

function App() {
  const [posts, setPosts] = useState([])
  const [currentPost, setCurrentPost] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 })

  const loadPosts = async (pageNum = page) => {
    try {
      setLoading(true)
      setError(null)
      const response = await getPosts(pageNum, 10)
      setPosts(response.posts)
      setPagination(response.pagination)
      setPage(response.pagination.page)
    } catch (err) {
      setError('게시글을 불러오는데 실패했습니다.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const handleCreatePost = async (postData) => {
    try {
      setError(null)
      await createPost(postData)
      setSuccess('게시글이 작성되었습니다.')
      setShowForm(false)
      loadPosts(1)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError('게시글 작성에 실패했습니다.')
      console.error(err)
    }
  }

  const handleUpdatePost = async (id, postData) => {
    try {
      setError(null)
      await updatePost(id, postData)
      setSuccess('게시글이 수정되었습니다.')
      setShowForm(false)
      setCurrentPost(null)
      loadPosts(page)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError('게시글 수정에 실패했습니다.')
      console.error(err)
    }
  }

  const handleDeletePost = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }
    try {
      setError(null)
      await deletePost(id)
      setSuccess('게시글이 삭제되었습니다.')
      setShowDetail(false)
      setCurrentPost(null)
      loadPosts(page)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError('게시글 삭제에 실패했습니다.')
      console.error(err)
    }
  }

  const handleViewPost = async (id) => {
    try {
      setLoading(true)
      setError(null)
      const post = await getPost(id)
      setCurrentPost(post)
      setShowDetail(true)
    } catch (err) {
      setError('게시글을 불러오는데 실패했습니다.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleEditPost = async (id) => {
    try {
      setLoading(true)
      setError(null)
      const post = await getPost(id)
      setCurrentPost(post)
      setShowDetail(false)
      setShowForm(true)
    } catch (err) {
      setError('게시글을 불러오는데 실패했습니다.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleNewPost = () => {
    setCurrentPost(null)
    setShowForm(true)
    setShowDetail(false)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setCurrentPost(null)
  }

  const handleCloseDetail = () => {
    setShowDetail(false)
    setCurrentPost(null)
  }

  return (
    <div className="App">
      <div className="header">
        <div className="container">
          <h1>게시판</h1>
        </div>
      </div>

      <div className="container">
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div style={{ marginBottom: '20px', textAlign: 'right' }}>
          <button className="btn btn-primary" onClick={handleNewPost}>
            새 게시글 작성
          </button>
        </div>

        {loading && !showDetail && !showForm ? (
          <div className="loading">로딩 중...</div>
        ) : (
          <>
            {!showForm && !showDetail && (
              <PostList
                posts={posts}
                onViewPost={handleViewPost}
                pagination={pagination}
                onPageChange={loadPosts}
              />
            )}

            {showForm && (
              <PostForm
                post={currentPost}
                onSubmit={currentPost ? (data) => handleUpdatePost(currentPost.id, data) : handleCreatePost}
                onCancel={handleCloseForm}
              />
            )}

            {showDetail && currentPost && (
              <PostDetail
                post={currentPost}
                onEdit={() => handleEditPost(currentPost.id)}
                onDelete={() => handleDeletePost(currentPost.id)}
                onClose={handleCloseDetail}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App

