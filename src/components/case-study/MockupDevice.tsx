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
    <div className={cn("relative mx-auto w-full group", className)}>
      {/* Phone Case Frame */}
      <div className="relative aspect-[9/18.5] rounded-[3.5rem] border-[12px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] overflow-hidden">
        {/* Screen */}
        <div className="h-full w-full overflow-hidden rounded-[2.8rem] bg-card relative">
          <Image
            src={src}
            alt={alt}
            width={400}
            height={822}
            className="h-full w-full object-cover"
            data-ai-hint={hint}
          />
          
          {/* Mock App Content (Visual Overlay to match reference) */}
          <div className="absolute inset-0 bg-white/5 pointer-events-none" />
          
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1a1a1a] rounded-full z-20" />
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 rounded-[2.8rem] bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-30" />
      </div>

      {/* Side Buttons Visuals */}
      <div className="absolute top-[18%] -right-[13px] w-1 h-12 bg-[#1a1a1a] rounded-r-lg" />
      <div className="absolute top-[25%] -left-[13px] w-1 h-8 bg-[#1a1a1a] rounded-l-lg" />
      <div className="absolute top-[32%] -left-[13px] w-1 h-12 bg-[#1a1a1a] rounded-l-lg" />
      <div className="absolute top-[39%] -left-[13px] w-1 h-12 bg-[#1a1a1a] rounded-l-lg" />
    </div>
  );
}
