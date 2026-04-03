'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { signup } from '../actions'

export default function SignupPage() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1
          className="text-2xl font-semibold mb-1"
          style={{ color: '#032147' }}
        >
          Create account
        </h1>
        <p className="text-sm mb-6" style={{ color: '#888888' }}>
          Start managing your personal tasks
        </p>

        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium" style={{ color: '#032147' }}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': '#209dd7' } as React.CSSProperties}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium" style={{ color: '#032147' }}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': '#209dd7' } as React.CSSProperties}
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-1 rounded-lg py-2 text-sm font-medium text-white transition-opacity disabled:opacity-60"
            style={{ backgroundColor: '#753991' }}
          >
            {pending ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm" style={{ color: '#888888' }}>
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-medium hover:underline"
            style={{ color: '#209dd7' }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
