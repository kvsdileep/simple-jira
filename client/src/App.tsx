import { useTheme } from './hooks/useTheme'
import { Sun, Moon } from 'lucide-react'
export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-200">
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <h1 className="font-mono text-xl font-semibold tracking-tight text-indigo-600 dark:text-indigo-400">simple-jira</h1>
        <button onClick={toggle} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors duration-150" aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </header>
      <main className="p-6">
        <p className="text-slate-500 dark:text-slate-400 font-mono text-sm">Board loading...</p>
      </main>
    </div>
  )
}
