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

const WORDMARK_SIZE_MAP = {
  sm: 'text-base sm:text-lg',
  md: 'text-lg sm:text-xl',
  lg: 'text-xl sm:text-2xl',
  xl: 'text-2xl sm:text-3xl',
};

export function BrandName({ className = '' }: { className?: string }) {
  return (
    <span className={`brand-wordmark text-[#E52435] ${className}`}>
      TechworldQuantumAI
    </span>
  );
}

export function BrandLogo({
  size = 'md',
  showText = true,
  showTagline = true,
  className = '',
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`${SIZE_MAP[size]} rounded-full bg-white ring-2 ring-[#E52435]/45 shadow-[0_0_24px_rgba(229,36,53,0.2)] flex items-center justify-center overflow-hidden shrink-0`}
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
          <span
            className={`brand-wordmark block truncate text-[#E52435] group-hover:text-[#C8172A] ${WORDMARK_SIZE_MAP[size]}`}
          >
            TechworldQuantumAI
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
