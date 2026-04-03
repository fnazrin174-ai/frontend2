import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import TodoItem from '@/components/TodoItem'

vi.mock('@/app/actions', () => ({
  toggleTodo: vi.fn().mockResolvedValue(undefined),
  deleteTodo: vi.fn().mockResolvedValue(undefined),
}))

const baseTodo = { id: '1', title: 'Buy milk', is_complete: false }

describe('TodoItem', () => {
  beforeEach(() => vi.clearAllMocks())

  it('renders the task title', () => {
    render(<TodoItem todo={baseTodo} />)
    expect(screen.getByText('Buy milk')).toBeInTheDocument()
  })

  it('renders an unchecked checkbox when is_complete is false', () => {
    render(<TodoItem todo={baseTodo} />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('renders a checked checkbox when is_complete is true', () => {
    render(<TodoItem todo={{ ...baseTodo, is_complete: true }} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('applies line-through style when complete', () => {
    render(<TodoItem todo={{ ...baseTodo, is_complete: true }} />)
    const title = screen.getByText('Buy milk')
    expect(title).toHaveStyle({ textDecoration: 'line-through' })
  })

  it('renders a delete button', () => {
    render(<TodoItem todo={baseTodo} />)
    expect(screen.getByRole('button', { name: /delete task/i })).toBeInTheDocument()
  })

  it('calls toggleTodo when checkbox is clicked', async () => {
    const { toggleTodo } = await import('@/app/actions')
    render(<TodoItem todo={baseTodo} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(toggleTodo).toHaveBeenCalledWith('1', true)
  })

  it('calls deleteTodo when delete button is clicked', async () => {
    const { deleteTodo } = await import('@/app/actions')
    render(<TodoItem todo={baseTodo} />)
    await userEvent.click(screen.getByRole('button', { name: /delete task/i }))
    expect(deleteTodo).toHaveBeenCalledWith('1')
  })
})
