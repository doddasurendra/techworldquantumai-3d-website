interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-10 w-10 p-0.5',
  md: 'h-12 w-12 p-1',
  lg: 'h-16 w-16 p-1.5',
  xl: 'h-24 w-24 sm:h-28 sm:w-28 p-2',
};

export function BrandLogo({
  size = 'md',
  showText = true,
  showTagline = true,
  className = '',
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`${SIZE_MAP[size]} rounded-full bg-white ring-2 ring-cyan-400/45 shadow-[0_0_24px_rgba(34,211,238,0.22)] flex items-center justify-center overflow-hidden shrink-0`}
      >
        <img
          src="/assets/techworldquantumai-logo.webp"
          alt="TechworldQuantumAI — Quantum Computing, Artificial Intelligence, Tomorrow's Technology Official Logo"
          className="h-full w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
      {showText && (
        <div className="leading-tight min-w-0">
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white block truncate">
            Techworld<span className="text-cyan-400">Quantum</span>
            <span className="text-violet-400">AI</span>
          </span>
          {showTagline && (
            <span className="block text-[10px] tracking-[0.18em] uppercase text-slate-300 font-medium truncate">
              Tomorrow&apos;s Technology
            </span>
          )}
        </div>
      )}
    </div>
  );
}
