import { useCallback, useState } from "react";
import { cn } from "@/utils/cn";
import { PROJECTS, type Project } from "@/data/site";
import { useImageParallax } from "@/lib/hooks";
import { Icon } from "./Icons";
import { Modal, ModalClose } from "./Modal";
import { Reveal, SectionIntro } from "./ui";

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const imageRef = useImageParallax<HTMLImageElement>(20);

  return (
    <Reveal
      as="article"
      delay={index * 110}
      className={cn("group", index === 1 && "lg:mt-16", index === 2 && "lg:mt-32")}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Read the ${project.client} case study`}
        className="block w-full cursor-pointer text-left"
      >
        <div className="relative overflow-hidden rounded-[26px] bg-paper-deep">
          <div className={cn("relative overflow-hidden", index === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}>
            <img
              ref={imageRef}
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="media-parallax h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
            <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-ink/5 bg-cream/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
              {project.sector} · {project.year}
            </span>
            <span
              aria-hidden="true"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-ink shadow-[0_10px_25px_-15px_rgba(19,18,15,0.5)] backdrop-blur-sm transition-colors duration-500 group-hover:bg-lime"
            >
              <Icon
                name="arrow-up-right"
                className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="font-display text-[2rem] leading-none tracking-[-0.015em] text-ink sm:text-[2.2rem]">
            {project.client}
          </h3>
          <p className="mt-3 max-w-[34ch] text-[14.5px] leading-relaxed text-muted">{project.blurb}</p>
          <div className="mt-5 flex items-baseline gap-2.5 border-t border-line pt-4">
            <span className="font-display text-[2.1rem] leading-none tracking-[-0.02em] text-ink">
              {project.result}
            </span>
            <span className="text-[13px] leading-snug text-muted">{project.resultLabel}</span>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-medium text-ink">
              Read case
              <Icon
                name="arrow-up-right"
                className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </button>
    </Reveal>
  );
}

function CaseStudy({
  project,
  onClose,
  onOpenInquiry,
}: {
  project: Project;
  onClose: () => void;
  onOpenInquiry: (context?: string) => void;
}) {
  return (
    <article>
      <div className="relative h-56 overflow-hidden sm:h-72">
        <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10"
        />
        <ModalClose onClose={onClose} tone="dark" className="absolute right-4 top-4 z-10" />
        <div className="absolute inset-x-6 bottom-5 text-paper sm:inset-x-9 sm:bottom-7">
          <p className="eyebrow text-paper/70">
            {project.sector} · {project.year}
          </p>
          <h3 className="mt-2.5 font-display text-[2.4rem] leading-none tracking-[-0.02em] sm:text-[3rem]">
            {project.client}
          </h3>
        </div>
      </div>

      <div className="p-6 sm:p-9">
        <p className="max-w-[30ch] font-display text-[1.7rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[2.1rem]">
          {project.headline}
        </p>

        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 sm:grid-cols-3">
          <div>
            <dt className="eyebrow text-muted">Services</dt>
            <dd className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
              {project.services.join(", ")}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Timeline</dt>
            <dd className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{project.timeline}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Built with</dt>
            <dd className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
              {project.stack.join(", ")}
            </dd>
          </div>
        </dl>

        <div className="mt-8 grid gap-7 sm:grid-cols-2">
          <div>
            <h4 className="eyebrow text-muted">The challenge</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{project.challenge}</p>
          </div>
          <div>
            <h4 className="eyebrow text-muted">What we did</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{project.approach}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-line bg-cream p-4">
              <p className="font-display text-[2.4rem] leading-[0.85] tracking-[-0.02em] text-ink">
                {metric.value}
              </p>
              <p className="mt-2.5 text-[12.5px] leading-snug text-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        <blockquote className="on-dark mt-8 rounded-2xl bg-ink p-6 text-paper sm:p-7">
          <p className="font-display text-[1.55rem] leading-[1.12] tracking-[-0.01em] sm:text-[1.8rem]">
            “{project.quote.text}”
          </p>
          <footer className="mt-4 text-[13px] text-paper/65">
            {project.quote.author}, {project.quote.role}
          </footer>
        </blockquote>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onOpenInquiry(project.client);
            }}
          >
            Start a project like this
            <Icon name="arrow-up-right" className="arrow h-4 w-4" />
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Back to work
          </button>
        </div>
      </div>
    </article>
  );
}

export function Work({ onOpenInquiry }: { onOpenInquiry: (context?: string) => void }) {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="work" className="py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <SectionIntro
            eyebrow="Selected work"
            title="Proof, not promises."
            copy="Three recent launches, three very different businesses. The approach never changes: understand what makes the brand worth choosing, then build the site that proves it."
          />
          <Reveal delay={240} className="hidden max-w-[13rem] lg:block">
            <p className="text-right text-[13px] leading-relaxed text-muted">
              Open any project to read the short version of how it came together — and what it
              moved.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-x-7 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={setActive} />
          ))}
        </div>
      </div>

      <Modal
        open={active !== null}
        onClose={close}
        label={active ? `${active.client} case study` : "Case study"}
      >
        {active ? (
          <CaseStudy project={active} onClose={close} onOpenInquiry={onOpenInquiry} />
        ) : null}
      </Modal>
    </section>
  );
}
