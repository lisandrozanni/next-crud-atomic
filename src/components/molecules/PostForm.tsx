'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Post } from '@/types/post'

type Props = {
  onSubmit: (title: string, body: string) => void
  onCancel?: () => void
  editingPost?: Post | null
  loading: boolean
}

export function PostForm({ onSubmit, onCancel, editingPost, loading }: Props) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title)
      setBody(editingPost.body)
    }
  }, [editingPost])

  const isValid = title.trim().length > 0 && body.trim().length > 0

  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        if (!isValid) return
        onSubmit(title.trim(), body.trim())
        if (!editingPost) {
          setTitle('')
          setBody('')
        }
      }}
      className={
        editingPost
          ? 'flex flex-col gap-3'
          : 'bg-white border rounded-xl p-4 flex flex-col gap-3 shadow-sm'
      }
    >
      <input
        className="border rounded-lg p-2 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Título"
      />

      <textarea
        className="border rounded-lg p-2 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="Contenido"
      />

      <div className="flex justify-end gap-2">
        {editingPost && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition"
          >
            Cancelar
          </button>
        )}

        <div className={!isValid || loading ? 'opacity-50' : ''}>
          <Button type="submit" disabled={!isValid || loading}>
            {editingPost ? 'Actualizar' : 'Crear'}
          </Button>
        </div>
      </div>
    </form>
  )
}
