import type { IconName } from "./Icons";
import { Icon } from "./Icons";
import { Reveal, SectionIntro } from "./ui";

const SERVICES: { icon: IconName; title: string; copy: string; deliverables: string }[] = [
  {
    icon: "compass",
    title: "Positioning & messaging",
    copy: "A sharper story, told in the order your customers actually need to hear it. We find the sentence your competitors can't credibly say.",
    deliverables: "Messaging framework · Sitemap · Copy direction",
  },
  {
    icon: "layers",
    title: "Art direction & UI",
    copy: "A distinctive visual language — type, colour, photography, layout — designed as a system, not a stack of one-off pages.",
    deliverables: "Art direction · Design system · Prototypes",
  },
  {
    icon: "code",
    title: "Front-end engineering",
    copy: "Hand-built, accessible interfaces that feel instant: semantic markup, 95+ Lighthouse scores, and none of the plugin bloat.",
    deliverables: "React / Next.js · Webflow · Headless CMS",
  },
  {
    icon: "grid",
    title: "CMS & commerce",
    copy: "Editor-friendly content and checkout flows your team can run without calling us — or Shopify when selling is the whole point.",
    deliverables: "Sanity · Shopify / Plus · Migrations",
  },
  {
    icon: "spark",
    title: "Motion & interaction",
    copy: "Scroll-driven moments and micro-interactions that guide attention and add character — always respectful of reduced-motion settings.",
    deliverables: "Micro-interactions · Scroll effects · GSAP",
  },
  {
    icon: "chart",
    title: "CRO & experimentation",
    copy: "Launch is the starting line. We instrument, test and tune until the numbers tell a better story than the screenshots do.",
    deliverables: "Analytics · A/B tests · Monthly reporting",
  },
];

const PIPELINE = ["Strategy", "Design", "Build", "Grow"];

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-paper-deep/45 py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <SectionIntro
          eyebrow="What we do"
          title={
            <>
              Everything a modern site needs.
              <br className="hidden sm:block" /> <em className="italic">Nothing</em> it doesn&rsquo;t.
            </>
          }
          copy="Six disciplines, one team, one point of contact. Pick the whole pipeline or just the part you're missing."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:mt-16 md:grid-cols-3">
          {/* featured banner */}
          <Reveal className="sm:col-span-2 md:col-span-3">
            <article className="lift relative flex h-full flex-col justify-between gap-9 overflow-hidden rounded-[28px] border border-ink bg-lime p-7 text-ink sm:p-9 md:flex-row md:items-end lg:gap-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.6),rgba(255,255,255,0))]"
              />
              <div className="relative max-w-[36rem]">
                <p className="eyebrow text-ink/60">The Meridian difference</p>
                <h3 className="mt-4 font-display text-[clamp(2.05rem,3.5vw,2.95rem)] leading-[0.97] tracking-[-0.022em]">
                  One senior team, from first sketch to first sale.
                </h3>
                <p className="mt-4 max-w-[32rem] text-[15px] leading-relaxed text-ink/75">
                  No account layers, no throw-it-over-the-wall. The people you meet on day one are
                  the ones designing, writing and shipping your site — which is why it stays sharp,
                  and why it lands on time.
                </p>
              </div>

              <div className="relative flex flex-wrap items-center gap-x-2.5 gap-y-3 md:max-w-[15rem]">
                {PIPELINE.map((step, index) => (
                  <span key={step} className="flex items-center gap-2.5">
                    <span className="rounded-full border border-ink/20 bg-lime/50 px-4 py-2 text-[12.5px] font-medium whitespace-nowrap">
                      <span className="mr-1.5 font-display text-[13px] text-ink/50">0{index + 1}</span>
                      {step}
                    </span>
                    {index < PIPELINE.length - 1 ? (
                      <Icon name="arrow-up-right" className="hidden h-3.5 w-3.5 rotate-45 text-ink/40 md:block" />
                    ) : null}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={80 + index * 70}>
              <article className="lift group flex h-full flex-col rounded-[26px] border border-ink/10 bg-cream/65 p-6 hover:border-ink/20 hover:bg-cream hover:shadow-[0_34px_60px_-45px_rgba(19,18,15,0.45)] sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/12 text-ink transition-colors duration-500 group-hover:border-lime group-hover:bg-lime">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-[1.65rem] leading-[1.05] tracking-[-0.015em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{service.copy}</p>
                <p className="mt-6 flex items-start gap-2.5 border-t border-line pt-4 text-[12.5px] leading-relaxed text-ink-soft">
                  <span className="mt-[0.45rem] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep" />
                  {service.deliverables}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10">
          <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-8">
            <p className="eyebrow shrink-0 text-muted">Toolkit</p>
            <p className="text-[13px] leading-relaxed text-muted">
              Figma · React · Next.js · Sanity · Shopify · Webflow · GSAP · Vercel · GA4 — chosen
              per project, never out of habit.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
