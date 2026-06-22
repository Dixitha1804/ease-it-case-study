"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function FloatingNav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out border-b py-6 px-[8vw]",
      isScrolled ? "bg-white/80 backdrop-blur-md border-border/40 py-4 shadow-sm" : "bg-transparent border-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#4E88CB]" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-[0.05em] text-foreground font-headline lowercase">ease it</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-light font-body">/ Case Study</span>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 font-body">
          <a href="#overview" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Overview</a>
          <a href="#problem" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Problem</a>
          <a href="#insights" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Insights</a>
          <a href="#principles" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Principles</a>
          <a href="#flow" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Flow</a>
          <a href="#decisions" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Decisions</a>
          <a href="#visuals" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Visuals</a>
          <a href="#showcase" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Showcase</a>
          <a href="#learnings" className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-primary transition-colors">Learnings</a>
        </div>

        {/* Info */}
        <div className="hidden lg:block font-body">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">2024 · 6 WKS</span>
        </div>
      </div>
    </nav>
  );
}
