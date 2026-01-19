'use client'

import { useEffect, useState } from 'react'
import { getPosts, createPost, deletePost, updatePost } from '@/services/posts'
import { Post } from '@/types/post'
import { PostForm } from '@/components/molecules/PostForm'
import { PostList } from '@/components/organisms/PostList'
import { Modal } from '@/components/atoms/Modal'
import { ConfirmContent } from '../molecules/ConfirmModal'
import { ModalType } from '@/types/modal'

export function HomeTemplate() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    getPosts().then(setPosts)
  }, [])

  async function handleSubmit(title: string, body: string) {
    setLoading(true)

    if (editingPost) {
      const updated = { ...editingPost, title, body }
      setPosts(posts.map(p => (p.id === editingPost.id ? updated : p)))

      if (editingPost.id > 0) {
        await updatePost(editingPost.id, { title, body })
      }

      setEditingPost(null)
      setActiveModal(null)
    } else {
      const optimistic: Post = {
        id: Date.now() * -1,
        title,
        body
      }

      setPosts([optimistic, ...posts])
      await createPost({ title, body })
    }

    setLoading(false)
  }

  async function confirmDelete() {
    if (deleteId === null) return

    setPosts(posts.filter(p => p.id !== deleteId))

    if (deleteId > 0) {
      await deletePost(deleteId)
    }

    setDeleteId(null)
    setActiveModal(null)
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-slate-900">
          Posts App
        </h1>

        <PostForm onSubmit={handleSubmit} loading={loading} />

        <PostList
          posts={posts}
          onEdit={post => {
            setEditingPost(post)
            setActiveModal('edit')
          }}
          onDelete={id => {
            setDeleteId(id)
            setActiveModal('delete')
          }}
        />

        <Modal open={activeModal !== null} onClose={() => setActiveModal(null)}>
          {activeModal === 'edit' && editingPost && (
            <>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Editar post
              </h2>
              <PostForm
                onSubmit={handleSubmit}
                editingPost={editingPost}
                loading={loading}
                onCancel={() => setActiveModal(null)}
              />
            </>
          )}

          {activeModal === 'delete' && (
            <ConfirmContent
              onConfirm={confirmDelete}
              onCancel={() => setActiveModal(null)}
            />
          )}
        </Modal>
      </div>
    </main>
  )
}
