export type ButtonVariant = 'primary' | 'glass' | 'light' | 'outline';

const BASE =
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-heading font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brandblue-500 cursor-pointer';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-[0_12px_30px_-10px_rgba(13,158,99,0.45)] hover:shadow-[0_18px_38px_-12px_rgba(26,102,232,0.5)]',
  glass: 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/15 hover:border-white/40',
  light: 'bg-white text-navy-900 hover:shadow-[0_14px_30px_-12px_rgba(255,255,255,0.3)]',
  outline: 'border border-slate-300 bg-white text-navy-900 hover:border-brandblue-600 hover:text-brandblue-700',
};

const SIZES = {
  md: 'px-6 py-3.5 text-sm',
  sm: 'px-5 py-2.5 text-xs',
} as const;

export function buttonStyles(variant: ButtonVariant = 'primary', size: keyof typeof SIZES = 'md') {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]}`;
}
