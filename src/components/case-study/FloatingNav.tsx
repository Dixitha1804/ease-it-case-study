"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function FloatingNav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out",
      isScrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
    )}>
      <div className="bg-white/80 backdrop-blur-md border border-border/40 rounded-full px-6 py-2 shadow-sm flex items-center gap-8">
        <span className="text-xs font-bold uppercase tracking-widest text-primary">Ease It</span>
        <div className="flex items-center gap-6">
          <a href="#problem" className="text-[10px] uppercase tracking-widest font-medium hover:text-primary transition-colors">Problem</a>
          <a href="#principles" className="text-[10px] uppercase tracking-widest font-medium hover:text-primary transition-colors">Principles</a>
          <a href="#solution" className="text-[10px] uppercase tracking-widest font-medium hover:text-primary transition-colors">Solution</a>
          <a href="#tool" className="text-[10px] uppercase tracking-widest font-medium hover:text-primary transition-colors">Lab</a>
        </div>
      </div>
    </nav>
  );
}
