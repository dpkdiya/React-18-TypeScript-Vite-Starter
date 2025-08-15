import React,{ useState } from 'react'
import { useUsers } from './services/users'
import { Button } from './components/Button'

export default function App() {
  const [count, setCount] = useState(0)
  const { data, isLoading } = useUsers()

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">React + Vite Starter</h1>
      <p className="opacity-80">Stack: React 18 • TS • Tailwind • React Query • Zustand • Jest • Cypress • Storybook</p>

      <Button onClick={() => setCount((c) => c + 1)}>Count: {count}</Button>

      <div className="mt-4">
        <h2 className="font-semibold">Users (mock API)</h2>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <ul className="list-disc ml-6">
            {(data ?? []).slice(0, 5).map((u: any) => <li key={u.id}>{u.name}</li>)}
          </ul>
        )}
      </div>
    </div>
  )
}
