import SectionHeading from './SectionHeading';
import { projects } from '../data/content';

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-space bg-paper">
      <div className="container-page">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected projects"
          title="Work across different needs"
          description="Illustrative examples of the kinds of sites we build, from storefronts to content platforms."
        />

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {projects.map((project) => (
            <article key={project.title}>
              <div className="overflow-hidden rounded-md border border-line bg-[#EDEAE3] shadow-frame">
                <img
                  src={project.image}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  alt={project.alt}
                  className="block h-auto w-full"
                />
              </div>
              <p className="eyebrow mt-6 !text-[11px]">{project.category}</p>
              <h3 className="mt-2 font-display text-2xl font-normal leading-snug text-ink">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-body">{project.description}</p>
              <p className="mt-4 text-xs text-muted">{project.scope.join(' · ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
