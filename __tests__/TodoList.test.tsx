import { render, screen } from '@testing-library/react'
import { vi, describe, it, expect } from 'vitest'
import TodoList from '@/components/TodoList'

vi.mock('@/app/actions', () => ({
  toggleTodo: vi.fn().mockResolvedValue(undefined),
  deleteTodo: vi.fn().mockResolvedValue(undefined),
}))

const todos = [
  { id: '1', title: 'First task', is_complete: false },
  { id: '2', title: 'Second task', is_complete: true },
  { id: '3', title: 'Third task', is_complete: false },
]

describe('TodoList', () => {
  it('renders the correct number of todo items', () => {
    render(<TodoList todos={todos} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('renders each task title', () => {
    render(<TodoList todos={todos} />)
    expect(screen.getByText('First task')).toBeInTheDocument()
    expect(screen.getByText('Second task')).toBeInTheDocument()
    expect(screen.getByText('Third task')).toBeInTheDocument()
  })

  it('renders an empty state message when the list is empty', () => {
    render(<TodoList todos={[]} />)
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument()
  })

  it('does not render list items when todos is empty', () => {
    render(<TodoList todos={[]} />)
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })
})
