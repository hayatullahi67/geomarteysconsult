import { SITE } from '../../data/siteData';

interface LogoProps {
  variant?: 'dark' | 'light';
}

export default function Logo({ variant = 'dark' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="flex items-center gap-3">
      <svg className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id={isLight ? 'logoGradLight' : 'logoGradDark'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A66E8" />
            <stop offset="100%" stopColor="#0D9E63" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="17" fill={isLight ? '#0B2F66' : '#071F44'} />
        <path
          d="M8 22C20 17 34 27 56 19"
          stroke="#3B82F6"
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M8 34C20 29 34 39 56 31"
          stroke="#12B76A"
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
          opacity=".9"
        />
        <path
          d="M8 46C20 41 34 51 56 43"
          stroke="#60A5FA"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity=".5"
        />
        <path
          d="M32 9v28"
          stroke={`url(#${isLight ? 'logoGradLight' : 'logoGradDark'})`}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="41" r="4.5" fill="#12B76A" stroke={isLight ? '#0B2F66' : '#071F44'} strokeWidth="2" />
      </svg>
      <span>
        <span
          className={`block font-heading text-xl font-extrabold leading-none tracking-tight sm:text-[1.28rem] ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          {SITE.brandName}
        </span>
        <span
          className={`mt-1 block text-[0.62rem] font-bold tracking-[0.28em] ${
            isLight ? 'text-brandgreen-300' : 'text-brandgreen-700'
          }`}
        >
          {SITE.brandSub}
        </span>
      </span>
    </span>
  );
}
