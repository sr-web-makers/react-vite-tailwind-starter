import { useState } from 'react'
import Button from '../components/Button.jsx'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        React, Vite and Tailwind CSS, ready to build on
      </h1>
      <p className="max-w-2xl text-lg text-slate-600">
        A small, clean starting point with routing, a shared layout and a theme. Edit
        <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-sm">src/pages/Home.jsx</code>
        and save to see changes instantly.
      </p>
      <div className="flex gap-3">
        <Button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</Button>
        <Button variant="ghost" onClick={() => setCount(0)}>Reset</Button>
      </div>
    </section>
  )
}
