import SectionHeading from './SectionHeading';
import { aboutPrinciples } from '../data/content';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-space bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            id="about-heading"
            eyebrow="About the studio"
            title="A studio focused on the work itself."
          />
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-body">
            <p>
              We are a digital studio building websites and web applications for organizations
              that need something dependable. Instead of a long chain of handoffs, the people who
              plan your site are the ones who design and build it.
            </p>
            <p>
              That keeps decisions clear, makes changes easier, and results in a site your team
              can live with well after launch.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pt-14">
          <ol className="divide-y divide-line border-t border-line">
            {aboutPrinciples.map((item) => (
              <li key={item.number} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <span className="text-xs font-semibold tracking-[0.12em] text-accent sm:col-span-2">
                  {item.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
