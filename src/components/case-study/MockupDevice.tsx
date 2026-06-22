'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MockupDeviceProps {
  src: string;
  alt: string;
  className?: string;
  hint?: string;
  animate?: boolean;
}

export function MockupDevice({ src, alt, className, hint, animate = true }: MockupDeviceProps) {
  return (
    <div className={cn("relative mx-auto w-full group perspective-1000", className)}>
      <div className={cn(
        "relative preserve-3d transition-transform duration-700 hover:rotate-x-0 hover:rotate-y-0",
        animate && "animate-float-tilt"
      )}>
        {/* Phone Case Frame */}
        <div className="relative aspect-[9/19.5] rounded-[3.5rem] border-[10px] border-[#1A1A1A] bg-[#1A1A1A] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] overflow-hidden">
          {/* Screen Content Container */}
          <div className="absolute inset-0 overflow-hidden rounded-[2.8rem] bg-[#FDFBF7] z-10">
            {/* The Image itself fills the container */}
            <div className="relative w-full h-full">
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover object-top"
                data-ai-hint={hint}
                priority
                unoptimized
              />
              
              {/* Mock App Content Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-white/5 to-transparent pointer-events-none z-20" />
              
              {/* Notch / Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1A1A1A] rounded-full z-30" />
            </div>
          </div>
          
          {/* Bezel Gloss */}
          <div className="absolute inset-0 rounded-[2.8rem] border border-white/5 pointer-events-none z-40" />
        </div>

        {/* Realistic Side Buttons */}
        <div className="absolute top-[18%] -right-[11px] w-[3px] h-12 bg-[#1A1A1A] rounded-r-sm" />
        <div className="absolute top-[22%] -left-[11px] w-[3px] h-8 bg-[#1A1A1A] rounded-l-sm" />
        <div className="absolute top-[30%] -left-[11px] w-[3px] h-12 bg-[#1A1A1A] rounded-l-sm" />
        
        {/* Soft shadow below for extra realism */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-black/20 blur-3xl rounded-full -z-10" />
      </div>
    </div>
  );
}
