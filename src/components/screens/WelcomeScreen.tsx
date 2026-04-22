import { Cloud } from 'lucide-react';

export default function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden flex-grow px-margin-mobile md:px-margin-desktop">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay bg-cover bg-center" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAONfQTUvWlOsfhGqkx-dfYdjSdzrGxZEOwbXfMXDhsbo3Oo2HG7Z87YVKgnVIsDNHqbF-sV20tKu1K2O1jSR1S0G-hJMVcmgeHDrBUnPQYcsqQCssEBabiM_qpOP93JQvAlqMePxtTwBUR8E3S_2kDn6h2WS1DGUhLFvEEkBMJzcnPJRQDcll0Ne1ugVpDpFy-IGBRnBh_3ycqUkCvGxvnAxXVO6TxdJ-q2JUllJEcsWaYpLezzs5h8jPC4ABqMKr3MwEHAmhRKw')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#14130f]/20 via-[#14130f]/60 to-[#14130f]"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-24 right-12 opacity-20 pointer-events-none">
        <Cloud className="text-secondary w-32 h-32" />
      </div>
      <div className="absolute bottom-40 left-10 opacity-10 pointer-events-none rotate-12">
        <Cloud className="text-secondary w-48 h-48" />
      </div>

      <section className="relative z-10 w-full max-w-2xl text-center space-y-12">
        {/* Calligraphy Emblem */}
        <div className="relative inline-block group">
          <div className="w-64 h-64 md:w-80 md:h-80 border border-secondary/20 rounded-full flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-sm bg-surface-container-lowest/30">
            <div className="absolute inset-4 border border-secondary/40 rounded-full"></div>
            <div className="absolute inset-0 ink-bleed"></div>
            
            <div className="relative z-10 space-y-2 flex flex-col items-center">
              <h1 className="font-serif text-5xl md:text-6xl text-secondary tracking-[0.2em] mb-4 vertical-rl">
                星语
              </h1>
              <p className="font-sans text-xs md:text-sm text-secondary/60 tracking-[0.4em] uppercase">Character Test</p>
            </div>
            
            <div className="absolute bottom-12 right-12 w-8 h-8 bg-error/80 flex items-center justify-center text-[10px] text-white font-serif rounded-sm rotate-3 shadow-lg">
              印
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto space-y-4 px-4">
          <h2 className="font-serif text-lg md:text-xl text-on-surface tracking-widest">
            探寻东方星辰的古老智慧
          </h2>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed opacity-80">
            结合古典星象与现代心理学，为您揭示潜藏在性格深处的真实自我。于寂静中聆听，星辰的低语。
          </p>
        </div>

        <div className="pt-8">
          <button 
            onClick={onNext}
            className="group relative px-16 py-4 bg-secondary text-primary-container font-sans font-medium text-lg tracking-[0.3em] overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(236,194,70,0.4)] active:scale-95 rounded-sm"
          >
            <span className="relative z-10">开始探索</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>
          
          <div className="mt-6 flex justify-center items-center gap-4 text-secondary/40">
            <div className="h-px w-8 bg-secondary/20"></div>
            <span className="text-[10px] tracking-[0.5em] font-serif uppercase">Silent Power</span>
            <div className="h-px w-8 bg-secondary/20"></div>
          </div>
        </div>
      </section>

      <div className="absolute bottom-24 w-full flex justify-center pointer-events-none opacity-30">
        <div className="w-px h-16 bg-gradient-to-b from-secondary to-transparent"></div>
      </div>
    </div>
  );
}
