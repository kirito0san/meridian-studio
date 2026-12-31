import SectionHeading from './SectionHeading';
import { processSteps } from '../data/content';

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="section-space bg-paper">
      <div className="container-page">
        <SectionHeading
          id="process-heading"
          eyebrow="Our process"
          title="From first conversation to handover"
          description="A clear sequence of steps so you always know what is happening and what comes next."
        />

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.number} className="border-t border-line pt-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-accent-tint text-xs font-semibold text-accent">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-body">{step.description}</p>
              <p className="mt-4 text-xs text-muted">
                <span className="font-medium text-ink-soft">Output:</span> {step.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
