const zodiacs = [
  { name: '白羊座', symbol: '♈' },
  { name: '金牛座', symbol: '♉' },
  { name: '双子座', symbol: '♊' },
  { name: '巨蟹座', symbol: '♋' },
  { name: '狮子座', symbol: '♌' },
  { name: '处女座', symbol: '♍' },
  { name: '天秤座', symbol: '♎' },
  { name: '天蝎座', symbol: '♏' },
  { name: '射手座', symbol: '♐' },
  { name: '摩羯座', symbol: '♑' },
  { name: '水瓶座', symbol: '♒' },
  { name: '双鱼座', symbol: '♓' },
]

interface ZodiacScreenProps {
  zodiac: string;
  setZodiac: (val: string) => void;
  onNext: () => void;
}

export default function ZodiacScreen({ zodiac, setZodiac, onNext }: ZodiacScreenProps) {
  return (
    <div className="w-full relative flex-grow flex items-center justify-center py-12 px-6 xiangyun-pattern">
      <div className="absolute inset-0 ink-wash-bg pointer-events-none"></div>

      <div className="relative w-full max-w-2xl flex flex-col items-center">
        <div className="relative w-[300px] h-[300px] md:w-[480px] md:h-[480px] flex items-center justify-center my-8">
          <div className="absolute inset-0 border border-secondary/20 rounded-full scale-[0.85] pointer-events-none"></div>
          <div className="absolute inset-0 border border-secondary/10 rounded-full scale-[0.98] pointer-events-none"></div>

          <div className="absolute z-10 flex flex-col items-center justify-center bg-[#1a1a2e]/60 backdrop-blur-xl w-32 h-32 md:w-40 md:h-40 rounded-full border border-secondary/30 shadow-[0_0_40px_rgba(212,175,55,0.1)]">
            <span className="font-serif text-sm md:text-base text-on-surface tracking-[0.3em] mb-2">选择你的</span>
            <span className="font-serif text-2xl md:text-3xl text-secondary tracking-[0.1em]">{zodiac || '星座'}</span>
          </div>

          {zodiacs.map((z, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const radius = 50; 
            const top = 50 + radius * Math.sin(angle);
            const left = 50 + radius * Math.cos(angle);
            const isSelected = zodiac === z.name;

            return (
              <div 
                key={z.name}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ top: `${top}%`, left: `${left}%` }}
              >
                <button 
                  onClick={() => setZodiac(z.name)}
                  className="w-12 h-12 md:w-16 md:h-16 flex flex-col items-center justify-center group active:scale-90 transition-transform"
                >
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-secondary/20 border-2 border-secondary shadow-[0_0_20px_rgba(212,175,55,0.6)]'
                      : 'border border-secondary/40 bg-[#1a1a2e]/40 hover:bg-secondary/20 hover:border-secondary hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  }`}>
                    <span className="text-secondary text-2xl md:text-3xl">{z.symbol}</span>
                  </div>
                  <span className={`text-[10px] font-sans mt-2 tracking-tighter ${isSelected ? 'text-secondary font-bold' : 'text-secondary/60'}`}>
                    {z.name}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 z-10 relative">
          <p className="font-sans text-on-surface/60 max-w-xs text-center text-sm md:text-base italic">
            "The stars incline, they do not determine. Explore the path written for you."
          </p>
          <button 
            disabled={!zodiac}
            onClick={onNext}
            className="bg-secondary text-primary-container disabled:opacity-50 disabled:cursor-not-allowed px-12 py-4 rounded-full font-sans font-medium tracking-widest hover:bg-[#bc3032] hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 shadow-lg"
          >
            确认选择
          </button>
        </div>
      </div>
      
      <div className="fixed top-20 right-10 opacity-20 pointer-events-none w-48 h-48 border-[0.5px] border-secondary rounded-full"></div>
      <div className="fixed bottom-32 left-10 opacity-10 pointer-events-none w-32 h-32 border-[0.5px] border-secondary rounded-full"></div>
    </div>
  );
}
