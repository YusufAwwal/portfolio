import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-slate-950 overflow-hidden relative">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <main className="relative z-10 glass p-12 rounded-3xl shadow-2xl max-w-2xl w-full text-center space-y-8 animate-slide-up">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">
            Portfolio v1
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium max-w-md mx-auto">
            A premium starting point for your next masterpiece, built with React, Vite, and Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="group relative px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-sky-500/25 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              Count is <span className="tabular-nums">{count}</span>
            </span>
            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-lg"></div>
          </button>

          <div className="flex items-center gap-4 text-sm font-semibold text-slate-500 uppercase tracking-widest">
            <span className="w-12 h-px bg-slate-800"></span>
            Built with
            <span className="w-12 h-px bg-slate-800"></span>
          </div>

          <div className="flex gap-8 items-center justify-center opacity-60 hover:opacity-100 transition-opacity">
             <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-bold text-sky-400">REACT</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-bold text-indigo-400">TYPESCRIPT</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-bold text-teal-400">TAILWIND</span>
             </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5">
          <p className="text-slate-500 text-sm italic">
            Edit <code className="text-sky-300 not-italic font-mono bg-sky-950/50 px-2 py-1 rounded">src/App.tsx</code> to get started.
          </p>
        </div>
      </main>

      <footer className="absolute bottom-8 text-slate-600 text-xs font-medium tracking-widest uppercase animate-fade-in">
        &copy; {new Date().getFullYear()} Yusuf Awwal &bull; Sigil Engine
      </footer>
    </div>
  )
}

export default App
