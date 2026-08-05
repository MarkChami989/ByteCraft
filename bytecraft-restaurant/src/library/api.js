import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5001',
})

export const getMembers = () => api.get('/members')
export const getMember = (id) => api.get(`/members/${id}`)
export const createMember = (member) => api.post('/members', member)
export const updateMember = (id, member) => api.put(`/members/${id}`, member)
export const deleteMember = (id) => api.delete(`/members/${id}`)

export const getBooks = () => api.get('/books')
export const getBook = (id) => api.get(`/books/${id}`)
export const createBook = (book) => api.post('/books', book)
export const updateBook = (id, book) => api.put(`/books/${id}`, book)
export const deleteBook = (id) => api.delete(`/books/${id}`)

export default api
