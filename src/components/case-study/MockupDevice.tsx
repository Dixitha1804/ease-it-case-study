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
    <div className={cn("relative mx-auto w-full max-w-[300px] perspective-1000", className)}>
      <div className="relative aspect-[9/19] rounded-[3rem] border-[8px] border-foreground/10 bg-foreground/5 p-1 shadow-2xl preserve-3d">
        <div className="h-full w-full overflow-hidden rounded-[2.5rem] bg-card">
          <Image
            src={src}
            alt={alt}
            width={300}
            height={633}
            className="h-full w-full object-cover"
            data-ai-hint={hint}
          />
        </div>
        {/* Shine effect */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
