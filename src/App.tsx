import { useState, useEffect } from 'react'
import characterImg from './assets/hero-character.png'
import { MessageSquare, Mail, Menu, Cpu, Timer, ShieldCheck, Activity, Sun, X } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import { SiDiscord, SiGmail } from 'react-icons/si'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [charge, setCharge] = useState(45)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setCharge(prev => (prev < 100 ? prev + (Math.random() > 0.8 ? 1 : 0) : 45))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden font-outfit text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div 
        style={{ 
          opacity: isLoading ? 0 : 1, 
          transition: "opacity 0.5s ease-out",
          pointerEvents: isLoading ? "none" : "auto"
        }}
      >
        {/* Background Character */}
        <div 
          className="fixed inset-0 z-0 bg-contain bg-[65%_center] bg-no-repeat opacity-90 transition-all duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${characterImg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/30"></div>
        </div>

        {/* Scanning Line Effect */}
        <div className="scanning-line"></div>

        {/* HEADER */}
        <header className="relative z-40 flex justify-between items-center px-16 py-8">
          <div className="flex items-center gap-6 group cursor-pointer">
            <Menu className="w-5 h-5 group-hover:text-accent transition-colors" />
            <span className="nav-font text-[10px] tracking-[0.4em]">Menu</span>
          </div>

          <nav className="flex gap-14 items-center">
            {['Home', 'About Us', 'Project', 'Pricing'].map((item, idx) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`nav-font text-[10px] hover:text-accent transition-all relative group`}
              >
                {item}
                {idx === 0 && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-accent shadow-[0_0_10px_var(--color-accent)]"></div>
                )}
              </a>
            ))}
          </nav>
        </header>

        {/* SIDEBAR - SOCIALS */}
        <aside className="fixed right-12 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-10">
           <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-accent/40 to-accent"></div>
           <a href="https://x.com/theprimus__" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-accent transition-all hover:scale-125"><FaXTwitter size={20} /></a>
           <a href="#" className="text-white/40 hover:text-accent transition-all hover:scale-125"><SiDiscord size={20} /></a>
           <a href="mailto:contact@primus.com" className="text-white/40 hover:text-accent transition-all hover:scale-125"><SiGmail size={20} /></a>
           <div className="w-[1px] h-32 bg-gradient-to-t from-transparent via-accent/40 to-accent"></div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="relative z-30 min-h-screen">
          
          {/* TOP HUD: Core Sync */}
          <div className="absolute top-32 left-[15%] lg:left-[22%] animate-fade-in">
            <div className="hud-panel w-72 md:w-80">
              <div className="flex justify-between items-center mb-6">
                 <span className="text-[10px] uppercase tracking-[0.5em] text-white/50">Core Sync</span>
                 <Sun size={14} className="text-accent animate-spin-slow" />
              </div>
              
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-bold tracking-tighter Michroma uppercase leading-none">{charge}%</span>
                <span className="text-[8px] uppercase tracking-[0.4em] text-white/30">System running</span>
              </div>

              <div className="progress-bar-container !h-4 !gap-1.5">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`progress-segment !w-1.5 ${i < (charge / 4.1) ? 'active' : ''}`}
                  ></div>
                ))}
              </div>
              <div className="hud-corner-tl !w-3 !h-3"></div>
              <div className="hud-corner-br !w-3 !h-3"></div>
            </div>
            <div className="absolute top-1/2 -right-16 w-24 h-[1px] bg-white/20 -rotate-6 pointer-events-none"></div>
          </div>

          {/* TOP RIGHT HUD: Profile Info */}
          <div className="absolute top-32 right-[10%] lg:right-[15%] animate-fade-in animation-delay-1000 hidden lg:block">
            <div className="flex items-start gap-8">
               <div className="Michroma text-6xl font-bold text-white/95">PR</div>
               <div className="pt-6">
                  <div className="w-64 h-[1px] bg-white/40 relative">
                     <div className="absolute left-0 top-0 -translate-x-full -translate-y-1/2 rotate-[160deg] w-32 h-[1px] bg-white/40 origin-right"></div>
                     <div className="absolute right-0 top-0 w-2.5 h-7 bg-accent/70"></div>
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.5em] mt-6 text-white/60 flex items-center gap-3">
                    <ShieldCheck size={14} className="text-accent" />
                    Discord Moderator
                  </div>
               </div>
            </div>
          </div>

          {/* BOTTOM LEFT: Primus Identity Text */}
          <div className="absolute bottom-28 left-20">
            <div className="relative p-14">
              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent"></div>
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-white/30"></div>
              
              <div className="title-font space-y-2 relative">
                 {/* Line 1: PRIMUS + Bigger Button */}
                 <div className="flex items-center gap-10 relative">
                    <span className="text-6xl md:text-7xl lg:text-[4.2rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">PRIMUS</span>
                    <div className="absolute left-[240px] top-[15px] z-40">
                       <button className="bg-accent hover:bg-white text-black font-extrabold px-9 py-4 Michroma text-[10px] tracking-[0.2em] flex items-center gap-4 group transition-all duration-300 shadow-[0_0_25px_rgba(234,179,8,0.4)] active:scale-95 whitespace-nowrap">
                          WORK WITH ME
                          <div className="w-2.5 h-2.5 bg-black"></div>
                       </button>
                    </div>
                 </div>

                 <div className="text-6xl md:text-7xl lg:text-[4.2rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">WEB3 CONTENT</div>
                 
                 <div className="flex items-end gap-12">
                   <span className="text-6xl md:text-7xl lg:text-[4.2rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">CREATOR</span>
                   <div className="mb-8 opacity-40 hidden lg:block">
                      <div className="w-40 h-[2px] bg-white relative">
                         <div className="absolute right-0 bottom-0 w-4 h-4 border-r border-b border-accent"></div>
                      </div>
                   </div>
                 </div>
              </div>
            </div>
          </div>

          {/* BOTTOM RIGHT: Roles Readout */}
          <div className="absolute bottom-28 right-20 text-right font-mono text-[10px] text-white/30 leading-loose uppercase tracking-[0.5em]">
            <div className="flex items-center justify-end gap-3"><Timer size={14} /> SERVER BUILDER</div>
            <div>EST : 2024_W3</div>
            <div>N: WEB3_CREATOR</div>
            <div className="text-accent/60 font-bold">PROJECT: MANAGER_OK</div>
          </div>

        </main>
      </div>
    </div>
  )
}

export default App
