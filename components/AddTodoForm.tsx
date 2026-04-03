'use client'

import { useRef, useTransition } from 'react'
import { addTodo } from '@/app/actions'

export default function AddTodoForm() {
  const ref = useRef<HTMLFormElement>(null)
  const [pending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await addTodo(formData)
      ref.current?.reset()
    })
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2 mb-6">
      <input
        name="title"
        type="text"
        required
        placeholder="Add a new task..."
        className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:border-transparent"
        style={{ '--tw-ring-color': '#209dd7' } as React.CSSProperties}
      />
      <button
        type="submit"
        disabled={pending}
        className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity disabled:opacity-60"
        style={{ backgroundColor: '#753991' }}
      >
        {pending ? 'Adding...' : 'Add'}
      </button>
    </form>
  )
}
