
import { SmallCard } from '@/components/SmallCard'
import { Button } from '@/components/ui/button'



export async function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-20 w-full">
      <div className="bg-[#062730] p-12 md:p-24 text-center relative overflow-hidden">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-12 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold text-white tracking-tight leading-tight">
            Ready to debug your<br />reading list?
          </h2>

          <div className="flex flex-col items-center gap-8">
            <Button
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-[#062730] h-14 px-8 rounded-lg uppercase tracking-widest font-mono text-sm border-2"
            >
              REVIEW MEMBERSHIP OPTIONS <span className="ml-2">↑</span>
            </Button>

            <div className="scale-110">
              <SmallCard className="text-white/80" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm font-mono mt-24 border-t border-white/10">
          <p>&copy; {currentYear} - Tech Book Club</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {/* Butterfly Icon */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 cursor-pointer hover:text-white transition-colors">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            {/* LinkedIn */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 cursor-pointer hover:text-white transition-colors">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  )
}
