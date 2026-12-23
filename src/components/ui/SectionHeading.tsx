import Eyebrow from './Eyebrow';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, dark = false }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col items-start justify-between gap-5 md:mb-16 md:flex-row md:items-end md:gap-8">
      <div>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2
          className={`max-w-[18ch] font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[3.15rem] ${
            dark ? 'text-white' : 'text-navy-900'
          }`}
        >
          {title}
        </h2>
      </div>
      <p className={`max-w-[46ch] text-base leading-relaxed md:text-lg ${dark ? 'text-slate-200/80' : 'text-slate-600'}`}>
        {description}
      </p>
    </div>
  );
}
