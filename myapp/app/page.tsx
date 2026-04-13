import Link from 'next/link';

interface StripItem {
  cls: string;
  label: string;
}

const stripItems: StripItem[] = [
  { cls: 'from-red-950/80 to-red-900/40', label: 'Triller' },
  { cls: 'from-blue-950/80 to-blue-900/40', label: 'Drama' },
  { cls: 'from-emerald-950/80 to-emerald-900/40', label: 'Fantastika' },
  { cls: 'from-purple-950/80 to-purple-900/40', label: 'Macəra' },
  { cls: 'from-amber-950/80 to-amber-900/40', label: 'Tarixi' },
  { cls: 'from-cyan-950/80 to-cyan-900/40', label: 'Komedi' },
  { cls: 'from-rose-950/80 to-rose-900/40', label: 'Cəsus' },
  { cls: 'from-indigo-950/80 to-indigo-900/40', label: 'Animasiya' },
  { cls: 'from-green-950/80 to-green-900/40', label: 'Biyoqrafiya' },
  { cls: 'from-violet-950/80 to-violet-900/40', label: 'Kriminal' },
];

const allStripItems: StripItem[] = [...stripItems, ...stripItems];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050508] overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-blue-900/20 animate-gradient-shift" />
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-red-600/10 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/5 rounded-full blur-[200px]" />
      </div>

      {/* Noise texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Glassmorphism Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50">
          <div className="font-bebas text-2xl tracking-[4px] text-white flex items-center gap-2">
            <span className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center text-sm shadow-lg shadow-red-600/30">
              C
            </span>
            CINE<span className="text-red-500">AZ</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
            <Link href="/movies" className="hover:text-white transition-colors duration-300">Filmlər</Link>
            <Link href="/series" className="hover:text-white transition-colors duration-300">Seriallar</Link>
            <Link href="/documentary" className="hover:text-white transition-colors duration-300">Sənədli</Link>
            <Link href="/popular" className="hover:text-white transition-colors duration-300">Populyar</Link>
          </div>

          <div className="flex gap-3">
            <Link
              href="/login"
              className="px-5 py-2 rounded-xl text-sm text-white/70 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Daxil ol
            </Link>
            <Link
              href="/movies"
              className="px-5 py-2 rounded-xl text-sm text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all duration-300 shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5"
            >
              Başla
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-red-400 text-xs font-medium tracking-wider uppercase mb-8 hover:bg-white/10 transition-colors cursor-default">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Azərbaycanın kino platforması
          </div>

          {/* Main Title with gradient */}
          <h1 className="font-bebas text-[clamp(80px,15vw,160px)] leading-[0.85] tracking-[4px] mb-6">
            <span className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
              XOŞ
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-orange-400 bg-clip-text text-transparent">
              GƏLMİSİNİZ
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Minlərlə film, serial və sənədli filmi yüksək keyfiyyətdə izləyin. 
            <span className="text-white/70"> İstədiyiniz vaxt, istədiyiniz yerdə.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="/movies"
              className="group relative px-8 py-4 rounded-2xl text-white font-medium overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 transition-all duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="relative flex items-center gap-2">
                Kinolara bax
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            
            <Link
              href="/login"
              className="px-8 py-4 rounded-2xl text-white/70 font-medium border border-white/10 hover:bg-white/5 hover:border-white/20 hover:text-white transition-all duration-300 backdrop-blur-sm"
            >
              Hesab aç
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">10K+</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">Film</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">Serial</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">4K</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">Keyfiyyət</div>
            </div>
          </div>
        </div>
      </section>

      {/* Glassmorphism Scrolling Strip */}
      <div className="fixed bottom-0 left-0 right-0 h-24 z-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 backdrop-blur-xl bg-white/5 border-t border-white/10" />
        
        <div className="relative h-full flex items-center">
          <div className="flex animate-scroll hover:[animation-play-state:paused]">
            {allStripItems.map((item, i) => (
              <div
                key={i}
                className={`flex-shrink-0 w-32 h-16 mx-2 rounded-xl border border-white/10 flex items-end p-3 text-xs font-medium text-white/60 tracking-wider uppercase bg-gradient-to-br ${item.cls} backdrop-blur-sm hover:scale-105 hover:border-white/20 transition-all duration-300 cursor-pointer group`}
              >
                <span className="group-hover:text-white transition-colors">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}