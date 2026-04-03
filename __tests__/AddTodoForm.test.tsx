import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import AddTodoForm from '@/components/AddTodoForm'

vi.mock('@/app/actions', () => ({
  addTodo: vi.fn().mockResolvedValue(undefined),
}))

describe('AddTodoForm', () => {
  beforeEach(() => vi.clearAllMocks())

  it('renders a text input', () => {
    render(<AddTodoForm />)
    expect(screen.getByPlaceholderText(/add a new task/i)).toBeInTheDocument()
  })

  it('renders a submit button', () => {
    render(<AddTodoForm />)
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
  })

  it('submit button is enabled when input is empty (HTML required handles validation)', () => {
    render(<AddTodoForm />)
    expect(screen.getByRole('button', { name: /add/i })).not.toBeDisabled()
  })

  it('calls addTodo with form data when submitted with a title', async () => {
    const { addTodo } = await import('@/app/actions')
    render(<AddTodoForm />)
    const input = screen.getByPlaceholderText(/add a new task/i)
    await userEvent.type(input, 'Write tests')
    await userEvent.click(screen.getByRole('button', { name: /add/i }))
    expect(addTodo).toHaveBeenCalled()
  })
})
