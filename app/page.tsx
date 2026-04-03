import { createClient } from '@/lib/supabase/server'
import { logout } from './(auth)/actions'
import AddTodoForm from '@/components/AddTodoForm'
import TodoList from '@/components/TodoList'

export default async function TodoPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: todos } = await supabase
    .from('todos')
    .select('id, title, is_complete')
    .order('created_at', { ascending: true })

  return (
    <div className="min-h-screen bg-slate-50">
      <header
        className="border-b border-slate-200 bg-white"
        style={{ borderBottomColor: '#ecad0a', borderBottomWidth: '2px' }}
      >
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold" style={{ color: '#032147' }}>
            My Tasks
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: '#888888' }}>
              {user?.email}
            </span>
            <form action={logout}>
              <button
                type="submit"
                className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-400 transition-colors"
                style={{ color: '#888888' }}
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        <AddTodoForm />
        <TodoList todos={todos ?? []} />
      </main>
    </div>
  )
}
