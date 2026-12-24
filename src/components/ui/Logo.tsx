import { SITE } from '../../data/siteData';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export default function Logo({ variant = 'dark', className }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <img
      src={isLight ? '/img/logo-light.png' : '/img/logo.png'}
      alt={`${SITE.fullName} logo`}
      width={639}
      height={625}
      draggable={false}
      className={`w-auto select-none ${className ?? 'h-14 sm:h-16'}`}
    />
  );
}
