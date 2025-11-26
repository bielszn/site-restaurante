import React from 'react';
import { Menu, ShoppingBag } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <div className="text-2xl font-display font-bold tracking-tighter text-white">
          BRASA<span className="text-brand-orange">.</span>
        </div>
      </div>
      
      <div className="flex gap-4 pointer-events-auto">
        <button className="p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-brand-orange hover:border-brand-orange transition-colors">
          <ShoppingBag size={20} />
        </button>
        <button className="p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-black transition-colors">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};