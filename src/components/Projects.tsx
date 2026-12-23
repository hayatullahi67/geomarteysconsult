import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, PROJECT_FILTERS } from '../data/siteData';
import type { ProjectFilter } from '../types';
import ProjectCard from './ProjectCard';
import { buttonStyles } from './ui/buttonStyles';
import SectionHeading from './ui/SectionHeading';

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visibleProjects = PROJECTS.filter((p) => filter === 'all' || p.category === filter);

  const countFor = (key: ProjectFilter) =>
    key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === key).length;

  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <SectionHeading
          eyebrow="Track Record"
          title="Selected Environmental Impact Assessments"
          description="A selection of EIAs completed for agricultural and road infrastructure developments across Delta State, including three major road projects for the Delta State Ministry of Works."
        />

        <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by sector">
          {PROJECT_FILTERS.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.key)}
                className={`rounded-full border px-5 py-2.5 font-heading text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-brandblue-600 hover:text-brandblue-700'
                }`}
              >
                {btn.label} <span className="ml-1 opacity-65">{countFor(btn.key)}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-brandblue-600/15 bg-gradient-to-r from-blue-50 to-emerald-50 p-6 sm:px-8">
          <div>
            <strong className="block font-heading text-lg text-navy-900">
              Public infrastructure &amp; private sector experience
            </strong>
            <p className="mt-1 text-sm text-slate-600">
              Delivering environmental studies across agriculture, transport corridors, construction, oil &amp; gas,
              water supply and public works.
            </p>
          </div>
          <a href="#contact" className={buttonStyles('outline', 'sm')}>
            Request Our Credentials
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
