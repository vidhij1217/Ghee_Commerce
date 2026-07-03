import { cn } from '@/lib/utils';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Brand emblem for Gaushala Pure.
 * A seal-style mark: a coiled "bilona" churn ring encircling a golden
 * ghee droplet, crowned with sunburst rays — a nod to the traditional
 * hand-churning process and the purity of the product, rather than a
 * generic letter-in-a-circle mark.
 */
export function LogoMark({ className, size = 44 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Gaushala Pure emblem"
    >
      <defs>
        <radialGradient id="logo-gold" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f2cd6b" />
          <stop offset="55%" stopColor="#d4a017" />
          <stop offset="100%" stopColor="#b8860b" />
        </radialGradient>
        <linearGradient id="logo-drop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="100%" stopColor="#fff8e7" />
        </linearGradient>
      </defs>

      {/* sunburst rays */}
      <g stroke="#b8860b" strokeWidth="4" strokeLinecap="round">
        <line x1="60" y1="2" x2="60" y2="-10" />
        <line x1="79.8" y1="5.5" x2="83.9" y2="-5.8" />
        <line x1="40.2" y1="5.5" x2="36.1" y2="-5.8" />
        <line x1="97.3" y1="15.6" x2="105" y2="6.4" />
        <line x1="22.7" y1="15.6" x2="15" y2="6.4" />
      </g>

      {/* coiled churn ring */}
      <circle cx="60" cy="60" r="53" stroke="#3b2f2f" strokeWidth="2.5" fill="none" />
      <circle
        cx="60"
        cy="60"
        r="53"
        stroke="#3b2f2f"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="3 9"
        opacity="0.6"
      />

      {/* pot / sun disc */}
      <circle cx="60" cy="60" r="44" fill="url(#logo-gold)" />

      {/* churn rod through the center */}
      <line x1="60" y1="24" x2="60" y2="96" stroke="#3b2f2f" strokeWidth="3" strokeLinecap="round" opacity="0.55" />

      {/* ghee droplet */}
      <g transform="translate(60,66) scale(1.25)">
        <path
          d="M0,-14 C6,-4 12,4 12,10 A12,12 0 1 1 -12,10 C-12,4 -6,-4 0,-14 Z"
          fill="url(#logo-drop)"
          stroke="#b8860b"
          strokeWidth="1"
        />
        <ellipse cx="-3.5" cy="4" rx="2.2" ry="3.4" fill="#ffffff" opacity="0.65" />
      </g>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  markSize?: number;
  light?: boolean;
  tagline?: boolean;
}

export function Logo({ className, markSize = 44, light = false, tagline = false }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={markSize} className="shrink-0 drop-shadow-sm" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-2xl font-bold tracking-tight',
            light ? 'text-cream' : 'text-brown'
          )}
        >
          Gaushala<span className="text-gold">Pure</span>
        </span>
        {tagline && (
          <span
            className={cn(
              'hidden sm:block text-[10px] font-medium uppercase tracking-[0.25em] mt-0.5',
              light ? 'text-beige/70' : 'text-brown-light/70'
            )}
          >
            Bilona Method Ghee
          </span>
        )}
      </span>
    </span>
  );
}
