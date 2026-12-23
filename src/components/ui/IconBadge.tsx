import { Activity, BadgeCheck, Building2, Droplets, FileText, Globe2, Layers, ShieldCheck, Users, Waves } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ServiceIconKey, ValueIconKey } from '../../types';

const SERVICE_ICONS: Record<ServiceIconKey, LucideIcon> = {
  droplets: Droplets,
  users: Users,
  layers: Layers,
  waves: Waves,
  activity: Activity,
  building: Building2,
};

const VALUE_ICONS: Record<ValueIconKey, LucideIcon> = {
  shield: ShieldCheck,
  file: FileText,
  badge: BadgeCheck,
  globe: Globe2,
};

interface IconBadgeProps {
  icon: ServiceIconKey | ValueIconKey;
  variant?: 'service-blue' | 'service-green' | 'value';
}

export default function IconBadge({ icon, variant = 'service-blue' }: IconBadgeProps) {
  const IconComponent =
    icon in SERVICE_ICONS
      ? SERVICE_ICONS[icon as ServiceIconKey]
      : VALUE_ICONS[icon as ValueIconKey];

  const sizeClass = variant === 'value' ? 'h-11 w-11 rounded-xl' : 'h-14 w-14 rounded-2xl';
  const colorClass =
    variant === 'service-green'
      ? 'bg-brandgreen-500/10 text-brandgreen-600'
      : variant === 'value'
        ? 'bg-brandgreen-500/10 text-brandgreen-700'
        : 'bg-brandblue-600/10 text-brandblue-600';

  return (
    <div className={`flex items-center justify-center ${sizeClass} ${colorClass}`}>
      <IconComponent className={variant === 'value' ? 'h-5 w-5' : 'h-7 w-7'} strokeWidth={1.8} />
    </div>
  );
}
