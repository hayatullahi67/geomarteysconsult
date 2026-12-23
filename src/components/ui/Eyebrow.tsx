interface EyebrowProps {
  children: string;
  dark?: boolean;
}

export default function Eyebrow({ children, dark = false }: EyebrowProps) {
  return (
    <span
      className={`mb-4 inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] ${
        dark ? 'text-brandgreen-300' : 'text-brandblue-700'
      }`}
    >
      <span className={`h-0.5 w-6 rounded-full ${dark ? 'bg-brandgreen-300' : 'bg-brand-gradient'}`} />
      {children}
    </span>
  );
}
