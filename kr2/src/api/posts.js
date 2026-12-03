import axios from 'axios'


const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
})


export const getPosts = async () => {
  const { data } = await api.get('/posts')
  return data
}


export const getPost = async (id) => {
  const { data } = await api.get(`/posts/${id}`)
  return data
}


export const createPost = async (post) => {
  const { data } = await api.post('/posts', post)
  return data
}


export const updatePost = async (id, post) => {
  const { data } = await api.put(`/posts/${id}`, post)
  return data
}


export const deletePost = async (id) => {
  await api.delete(`/posts/${id}`)
  return true
}