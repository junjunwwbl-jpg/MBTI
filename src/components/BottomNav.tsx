import { Sparkles, ScrollText, User } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-6 pb-4 bg-[#1a1a2e]/80 backdrop-blur-3xl rounded-t-3xl border-t border-secondary/20 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <a className="flex flex-col items-center justify-center text-on-surface/50 hover:text-on-surface transition-all tap-highlight-transparent" href="#">
        <Sparkles className="w-6 h-6 mb-1" />
        <span className="font-serif text-[10px] tracking-widest mt-1 uppercase">Divination</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface/50 hover:text-on-surface transition-all tap-highlight-transparent" href="#">
        <ScrollText className="w-6 h-6 mb-1" />
        <span className="font-serif text-[10px] tracking-widest mt-1 uppercase">History</span>
      </a>
      <a className="flex flex-col items-center justify-center text-secondary bg-secondary/10 rounded-full px-4 py-1 transition-all tap-highlight-transparent" href="#">
        <User className="w-6 h-6 mb-1 fill-secondary/20" />
        <span className="font-serif text-[10px] tracking-widest mt-1 uppercase">Profile</span>
      </a>
    </nav>
  );
}
