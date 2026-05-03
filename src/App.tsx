import { useState, useEffect } from 'react'
import characterImg from './assets/hero-character.png'
import { Linkedin, Instagram, Twitter, Menu, Cpu, Timer, ShieldCheck, Activity, Sun } from 'lucide-react'

function App() {
  const [charge, setCharge] = useState(45)

  useEffect(() => {
    const interval = setInterval(() => {
      setCharge(prev => (prev < 100 ? prev + (Math.random() > 0.8 ? 1 : 0) : 45))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden font-outfit text-white">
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
         <a href="#" className="text-white/40 hover:text-accent transition-all hover:scale-125"><Linkedin size={18} /></a>
         <a href="#" className="text-white/40 hover:text-accent transition-all hover:scale-125"><Instagram size={18} /></a>
         <a href="#" className="text-white/40 hover:text-accent transition-all hover:scale-125"><Twitter size={18} /></a>
         <div className="w-[1px] h-32 bg-gradient-to-t from-transparent via-accent/40 to-accent"></div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="relative z-30 min-h-screen px-20">
        
        {/* TOP HUD: Energy Charge (Shifted even closer to avatar) */}
        <div className="absolute top-28 left-[25%] lg:left-[30%] animate-fade-in">
          <div className="hud-panel w-64 md:w-72">
            <div className="flex justify-between items-center mb-5">
               <span className="text-[9px] uppercase tracking-[0.4em] text-white/50">Energy Charge</span>
               <Sun size={12} className="text-accent animate-spin-slow" />
            </div>
            
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-4xl font-bold tracking-tighter Michroma uppercase leading-none">{charge}%</span>
              <span className="text-[7px] uppercase tracking-[0.3em] text-white/30">System running</span>
            </div>

            <div className="progress-bar-container">
              {Array.from({ length: 24 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`progress-segment ${i < (charge / 4.1) ? 'active' : ''}`}
                ></div>
              ))}
            </div>
            <div className="hud-corner-tl !w-2 !h-2"></div>
            <div className="hud-corner-br !w-2 !h-2"></div>
          </div>
          
          {/* Pointer line to helmet */}
          <div className="absolute top-1/2 -right-12 w-20 h-[1px] bg-white/20 -rotate-12 pointer-events-none"></div>
        </div>

        {/* TOP RIGHT HUD: 02 Neural Visor (Further to the right) */}
        <div className="absolute top-32 right-[10%] lg:right-[15%] animate-fade-in animation-delay-1000 hidden lg:block">
          <div className="flex items-start gap-6">
             <div className="Michroma text-5xl font-bold text-white/95">02</div>
             <div className="pt-5">
                <div className="w-56 h-[1px] bg-white/40 relative">
                   <div className="absolute left-0 top-0 -translate-x-full -translate-y-1/2 rotate-[160deg] w-24 h-[1px] bg-white/40 origin-right"></div>
                   <div className="absolute right-0 top-0 w-2 h-6 bg-accent/70"></div>
                </div>
                <div className="text-[10px] uppercase tracking-[0.4em] mt-4 text-white/60 flex items-center gap-2">
                  <ShieldCheck size={12} className="text-accent" />
                  Neural Visor XV
                </div>
             </div>
          </div>
        </div>

        {/* BOTTOM LEFT: Main Text + Decorative Elements */}
        <div className="absolute bottom-24 left-24 max-w-xl">
          {/* Decorative Corner - Top Left */}
          <div className="absolute -top-14 -left-14 w-12 h-12 border-t-2 border-l-2 border-accent opacity-60"></div>
          
          {/* Decorative Triangle Corner - Top Right-ish of block */}
          <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-full mb-8 opacity-40">
             <div className="w-6 h-6 border-t-2 border-r-2 border-white"></div>
             <div className="w-2 h-2 bg-white absolute top-0 right-0"></div>
          </div>

          <div className="title-font space-y-1 relative">
             {/* Line 1: GEAR + Bigger Button Overlay */}
             <div className="flex items-center gap-10 relative">
                <span className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">GEAR</span>
                <div className="absolute left-[210px] top-[10px] z-40">
                   <button className="bg-accent hover:bg-white text-black font-extrabold px-8 py-3.5 Michroma text-[9px] tracking-[0.2em] flex items-center gap-4 group transition-all duration-300 shadow-[0_0_20px_rgba(234,179,8,0.4)] active:scale-95 whitespace-nowrap">
                      GET STARTED
                      <div className="w-2.5 h-2.5 bg-black"></div>
                   </button>
                </div>
             </div>

             <div className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">QUALITY</div>
             <div className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">SYSTEM OF</div>
             
             <div className="flex items-end gap-10">
               <span className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-white leading-[0.8] tracking-[-0.03em] scale-x-125 origin-left">THE FUTURES</span>
               <div className="mb-8 opacity-40 hidden lg:block">
                  <div className="w-36 h-[2px] bg-white relative">
                     <div className="absolute right-0 bottom-0 w-4 h-4 border-r border-b border-accent"></div>
                  </div>
               </div>
             </div>
          </div>

          {/* Decorative Corner Decor - Bottom Left */}
          <div className="absolute -bottom-12 -left-12 opacity-50 flex items-end gap-4">
             <div className="w-10 h-10 border-b-2 border-l-2 border-white"></div>
             <div className="w-4 h-4 bg-white/40"></div>
          </div>
          
          {/* Extra triangular decorative piece bottom left */}
          <div className="absolute -bottom-16 -left-16">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white/20">
               <path d="M0 24L24 24L0 0L0 24Z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        {/* BOTTOM RIGHT: Status readouts */}
        <div className="absolute bottom-24 right-24 text-right font-mono text-[9px] text-white/30 leading-loose uppercase tracking-[0.4em]">
          <div className="flex items-center justify-end gap-2"><Timer size={12} /> T : 0.23s</div>
          <div>LVL : 2.0_SYS</div>
          <div>N: 100 (90)_STABLE</div>
          <div className="text-accent/60 font-bold">SYSLOG: 40:23_OK</div>
        </div>

      </main>
    </div>
  )
}

export default App
