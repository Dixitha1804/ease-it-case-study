
'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MockupDeviceProps {
  src: string;
  alt: string;
  className?: string;
  hint?: string;
}

export function MockupDevice({ src, alt, className, hint }: MockupDeviceProps) {
  return (
    <div className={cn("relative mx-auto w-full group perspective-1000", className)}>
      <div className="relative preserve-3d animate-float-tilt transition-transform duration-700 hover:rotate-x-0 hover:rotate-y-0">
        {/* Phone Case Frame */}
        <div className="relative aspect-[9/18.5] rounded-[3.5rem] border-[10px] border-[#121212] bg-[#121212] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden">
          {/* Screen Content Container */}
          <div className="absolute inset-0 overflow-hidden rounded-[2.8rem] bg-[#FDFBF7] z-10">
            {/* The Image itself fills the container exactly */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                data-ai-hint={hint}
                priority
                unoptimized
              />
              
              {/* Mock App Content Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-white/5 to-transparent pointer-events-none z-20" />
              
              {/* Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#121212] rounded-full z-30" />
            </div>
          </div>
          
          {/* Bezel Gloss */}
          <div className="absolute inset-0 rounded-[2.8rem] border border-white/10 pointer-events-none z-40" />
        </div>

        {/* Realistic Side Buttons */}
        <div className="absolute top-[15%] -right-[11px] w-[3px] h-10 bg-[#121212] rounded-r-sm shadow-sm" />
        <div className="absolute top-[22%] -left-[11px] w-[3px] h-6 bg-[#121212] rounded-l-sm shadow-sm" />
        <div className="absolute top-[28%] -left-[11px] w-[3px] h-10 bg-[#121212] rounded-l-sm shadow-sm" />
        <div className="absolute top-[34%] -left-[11px] w-[3px] h-10 bg-[#121212] rounded-l-sm shadow-sm" />
        
        {/* Soft shadow below for extra realism */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/20 blur-3xl rounded-full -z-10" />
      </div>
    </div>
  );
}
