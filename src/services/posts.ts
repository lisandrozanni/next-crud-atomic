import axios from 'axios'
import { Post } from '@/types/post'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com'
})

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>('/posts', {
    params: { _limit: 7 }
  })
  return data
}

export async function createPost(post: Omit<Post, 'id'>): Promise<Post> {
  const { data } = await api.post<Post>('/posts', post)
  return data
}

export async function updatePost(id: number, post: Omit<Post, 'id'>): Promise<Post> {
  const { data } = await api.put<Post>(`/posts/${id}`, post)
  return data
}

export async function deletePost(id: number): Promise<void> {
  await api.delete(`/posts/${id}`)
}
