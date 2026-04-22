import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Moon, Star, Sun, Sunset } from 'lucide-react';

interface LoadingScreenProps {
  mbti: string;
  zodiac: string;
  onComplete: () => void;
}

export default function LoadingScreen({ mbti, zodiac, onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex-grow flex flex-col items-center justify-center relative ink-wash-overlay px-margin-mobile">
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[50%] h-[50%] bg-[#420000] rounded-full blur-[120px]"></div>
      </div>

      <div className="relative flex items-center justify-center z-10 w-full max-w-sm">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-64 h-64 md:w-80 md:h-80 border-dotted border-secondary/20 border-2 rounded-full flex items-center justify-center"
        >
          <Sun className="absolute top-0 -translate-y-1/2 text-secondary/60 w-6 h-6" />
          <Moon className="absolute bottom-0 translate-y-1/2 text-secondary/60 w-6 h-6" />
          <Star className="absolute left-0 -translate-x-1/2 text-secondary/60 w-6 h-6" />
          <Sunset className="absolute right-0 translate-x-1/2 text-secondary/60 w-6 h-6" />
        </motion.div>

        <div className="absolute flex flex-col items-center">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-secondary/40 flex items-center justify-center bg-background/40 backdrop-blur-md shadow-[0_0_40px_rgba(236,194,70,0.15)]">
            <span className="font-serif text-3xl md:text-5xl text-secondary mbti-glow tracking-tighter">
              {mbti || '...'}
            </span>
          </div>
        </div>

        <motion.div 
          animate={{ rotate: -360 }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border-t-2 border-l border-secondary/10"
        ></motion.div>
      </div>

      <div className="mt-24 text-center z-20">
        <h1 className="font-serif text-2xl md:text-3xl text-on-surface mb-4 tracking-[0.3em]">星语解读中...</h1>
        <p className="font-sans text-on-surface-variant max-w-md mx-auto opacity-70 italic text-sm">
          Gathering cosmic alignments and soul echoes from the celestial tapestry.
        </p>
        
        <div className="mt-12 flex justify-center gap-2">
          <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-secondary"></motion.div>
          <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-secondary"></motion.div>
          <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-secondary"></motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-24 right-12 opacity-5 pointer-events-none hidden md:block">
        <span className="text-[80px] md:text-[120px] font-serif text-on-surface vertical-rl">命运之道</span>
      </div>
    </div>
  );
}
