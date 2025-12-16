import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const getPosts = async (page = 1, limit = 10) => {
  const response = await api.get('/posts', {
    params: { page, limit }
  })
  return response.data
}

export const getPost = async (id) => {
  const response = await api.get(`/posts/${id}`)
  return response.data
}

export const createPost = async (postData) => {
  const response = await api.post('/posts', postData)
  return response.data
}

export const updatePost = async (id, postData) => {
  const response = await api.put(`/posts/${id}`, postData)
  return response.data
}

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`)
  return response.data
}

