import { Code2, Layout, LifeBuoy, ShoppingBag } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { services } from '../data/content';

const icons = { Layout, Code2, ShoppingBag, LifeBuoy };

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-space border-y border-line bg-white">
      <div className="container-page">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="What we do"
          description="Focused services that cover the design, build, and ongoing care of a website."
        />

        <div className="mt-14 grid gap-x-14 gap-y-12 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article key={service.title} className="border-t border-line pt-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-accent-tint text-accent">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{service.description}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-body">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="text-accent" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
