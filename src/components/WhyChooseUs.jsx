import SectionHeading from './SectionHeading';
import { differentiators } from '../data/content';

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="section-space border-y border-line bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="why-us-heading"
            eyebrow="Why choose us"
            title="Straightforward work, done properly."
            description="Good outcomes usually come from clear decisions and careful execution, not extra complexity."
          />
        </div>

        <div className="lg:col-span-8">
          <ol className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {differentiators.map((item) => (
              <li key={item.number} className="border-t border-line pt-5">
                <span className="text-xs font-semibold tracking-[0.12em] text-accent">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
