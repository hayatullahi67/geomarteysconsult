import { Mail, MapPin } from 'lucide-react';
import { SITE } from '../data/siteData';

export default function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-xs text-slate-300 lg:block">
      <div className="mx-auto flex min-h-[38px] w-[min(1240px,calc(100%-3rem))] items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-brandgreen-500 shadow-[0_0_0_4px_rgba(18,183,106,0.18)]" />
          <span>COMEG Registered Environmental &amp; Geoscience Consultancy</span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition hover:text-white">
            <Mail className="h-3.5 w-3.5 text-brandgreen-300" />
            {SITE.email}
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-brandgreen-300" />
            Effurun, Delta State, Nigeria
          </span>
        </div>
      </div>
    </div>
  );
}
