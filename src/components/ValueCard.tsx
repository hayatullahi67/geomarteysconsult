import type { ValueItem } from '../types';
import IconBadge from './ui/IconBadge';

interface ValueCardProps {
  value: ValueItem;
}

export default function ValueCard({ value }: ValueCardProps) {
  return (
    <div className="rounded-3xl border border-navy-900/10 bg-white p-6">
      <div className="mb-4">
        <IconBadge icon={value.icon} variant="value" />
      </div>
      <h4 className="mb-2 font-heading text-base font-bold text-navy-900">{value.title}</h4>
      <p className="text-sm leading-relaxed text-slate-600">{value.description}</p>
    </div>
  );
}
