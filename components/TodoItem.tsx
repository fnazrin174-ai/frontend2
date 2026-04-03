'use client'

import { useTransition } from 'react'
import { toggleTodo, deleteTodo } from '@/app/actions'

type Todo = {
  id: string
  title: string
  is_complete: boolean
}

export default function TodoItem({ todo }: { todo: Todo }) {
  const [pending, startTransition] = useTransition()

  function handleToggle() {
    startTransition(() => toggleTodo(todo.id, !todo.is_complete))
  }

  function handleDelete() {
    startTransition(() => deleteTodo(todo.id))
  }

  return (
    <li
      className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-slate-200 transition-opacity"
      style={{ opacity: pending ? 0.5 : 1 }}
    >
      <input
        type="checkbox"
        checked={todo.is_complete}
        onChange={handleToggle}
        disabled={pending}
        className="w-4 h-4 rounded cursor-pointer accent-[#209dd7]"
      />
      <span
        className="flex-1 text-sm"
        style={{
          color: todo.is_complete ? '#888888' : '#032147',
          textDecoration: todo.is_complete ? 'line-through' : 'none',
        }}
      >
        {todo.title}
      </span>
      <button
        onClick={handleDelete}
        disabled={pending}
        className="text-slate-400 hover:text-red-500 transition-colors text-lg leading-none disabled:opacity-40"
        aria-label="Delete task"
      >
        &times;
      </button>
    </li>
  )
}
