'use client'

import { Post } from '@/types/post'
import { Button } from '@/components/atoms/Button'

type Props = {
  posts: Post[]
  onDelete: (id: number) => void
  onEdit: (post: Post) => void
}

export function PostList({ posts, onDelete, onEdit }: Props) {
  if (posts.length === 0) {
    return (
      <div className="text-center text-slate-600 border rounded-xl p-8 animate-[fadeIn_0.2s_ease-out]">
        No hay posts disponibles
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts.map(post => (
        <div
          key={post.id}
          className="bg-white border rounded-xl p-4 flex flex-col gap-3 shadow-sm transition hover:shadow-md animate-[fadeInUp_0.25s_ease-out]"
        >
          <h2 className="font-semibold text-slate-900 text-lg">
            {post.title}
          </h2>
          <p className="text-slate-800 leading-relaxed">
            {post.body}
          </p>
          <div className="flex gap-2 mt-auto">
            <Button onClick={() => onEdit(post)}>Editar</Button>
            <Button variant="danger" onClick={() => onDelete(post.id)}>
              Eliminar
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
