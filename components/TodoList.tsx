import TodoItem from './TodoItem'

type Todo = {
  id: string
  title: string
  is_complete: boolean
}

export default function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return (
      <p className="text-center py-10 text-sm" style={{ color: '#888888' }}>
        No tasks yet. Add one above.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
