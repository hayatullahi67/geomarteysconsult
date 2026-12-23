import { MapPin } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isRoad = project.category === 'road';

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-navy-900/10 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-brandgreen-500/35 hover:shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
            isRoad ? 'bg-brandblue-600/10 text-brandblue-700' : 'bg-brandgreen-500/15 text-brandgreen-700'
          }`}
        >
          {project.categoryLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-brandgreen-600" />
          {project.location}
        </span>
      </div>

      <div>
        <h3 className="font-heading text-xl font-bold leading-snug tracking-tight text-navy-900 sm:text-[1.4rem]">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[0.93rem]">{project.detail}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-navy-900/10 pt-4 text-xs text-slate-500 sm:text-[0.82rem]">
        <span>{project.clientLabel}</span>
        <strong className="font-semibold text-navy-900">{project.client}</strong>
      </div>
    </article>
  );
}
