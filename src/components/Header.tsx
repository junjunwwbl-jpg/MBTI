import { Menu, UserCircle } from 'lucide-react';

export default function Header() {
  return (
    <nav className="bg-[#1a1a2e]/90 backdrop-blur-2xl border-b border-[#d4af37]/10 fixed top-0 z-50 flex justify-between items-center px-8 h-16 w-full">
      <div className="active:scale-95 transition-transform flex items-center cursor-pointer">
        <Menu className="text-secondary w-6 h-6" />
      </div>
      <div className="text-secondary font-serif font-bold tracking-widest uppercase text-sm">
        STAR TALK
      </div>
      <div className="active:scale-95 transition-transform flex items-center cursor-pointer">
        <UserCircle className="text-secondary w-6 h-6" />
      </div>
    </nav>
  );
}
