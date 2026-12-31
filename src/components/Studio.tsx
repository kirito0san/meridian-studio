import { IMG, STEPS } from "@/data/site";
import { useImageParallax } from "@/lib/hooks";
import { Asterisk, Icon } from "./Icons";
import { Reveal, SectionIntro } from "./ui";

const VALUES = [
  "Senior only — every project is led by a founder",
  "Fixed scope, fixed price — no surprise change orders",
  "Built to hand over — your team runs it after launch",
];

export function Studio() {
  const imageRef = useImageParallax<HTMLImageElement>(20);

  return (
    <section id="process" className="py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
          <div>
            <SectionIntro
              eyebrow="The studio"
              title={
                <>
                  Small on purpose.
                  <br />
                  <em className="italic">Senior</em> by design.
                </>
              }
              copy="Meridian is five people in Lisbon — a strategist, two designers and two engineers — working with a short list of clients at a time. No junior handoffs, no telephone game."
            />

            <ul className="mt-8 space-y-3.5">
              {VALUES.map((value, index) => (
                <Reveal
                  as="li"
                  key={value}
                  delay={220 + index * 80}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-soft"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-paper">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {value}
                </Reveal>
              ))}
            </ul>

            <Reveal delay={480} className="mt-9">
              <p className="font-display text-[1.45rem] italic leading-none text-ink">
                Ada Reis &amp; Tomás Lemos
              </p>
              <p className="mt-2 text-[12.5px] text-muted">Founders, Meridian Studio</p>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={140} className="relative">
            <div className="group relative overflow-hidden rounded-[30px] bg-paper-deep">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  ref={imageRef}
                  src={IMG.studioNote}
                  alt="A pale ceramic vase holding sculptural botanicals on soft linen in the Meridian studio"
                  loading="lazy"
                  decoding="async"
                  className="media-parallax h-full w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4 text-paper">
                <p className="max-w-[12rem] font-display text-[1.65rem] leading-[1.05] tracking-[-0.01em]">
                  A quiet studio, loud ideas.
                </p>
                <span className="rounded-full border border-paper/30 bg-ink/25 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm">
                  Lisbon · Since 2018
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 grid h-16 w-16 place-items-center rounded-full bg-lime text-ink shadow-[0_20px_35px_-18px_rgba(19,18,15,0.5)] sm:-right-4 sm:-top-4 sm:h-[4.5rem] sm:w-[4.5rem]"
            >
              <Asterisk className="h-6 w-6 animate-spin-slow" />
            </div>
          </Reveal>
        </div>

        {/* ------------------------------ process ------------------------------ */}
        <div className="mt-20 sm:mt-24 lg:mt-28">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2.5 text-muted">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime-deep" />
                  How we work
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h3 className="mt-4 max-w-[16ch] font-display text-[clamp(2.05rem,4vw,3.15rem)] leading-[0.98] tracking-[-0.022em] text-ink">
                  A calm process. <em className="italic">A fast one.</em>
                </h3>
              </Reveal>
            </div>
            <Reveal delay={180}>
              <p className="max-w-[23rem] text-[14px] leading-relaxed text-muted">
                Dated milestones from day one, a shared workspace you can drop into any time, and a
                weekly demo you can actually click through.
              </p>
            </Reveal>
          </div>

          <ol className="mt-11 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Reveal
                as="li"
                key={step.n}
                delay={index * 110}
                className="border-t border-ink/15 pt-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-[2.7rem] leading-none tracking-[-0.02em] text-ink/25">
                    {step.n}
                  </span>
                  <span className="rounded-full border border-ink/12 bg-cream/70 px-3 py-1 text-[11px] font-medium text-ink-soft">
                    {step.duration}
                  </span>
                </div>
                <h4 className="mt-5 font-display text-[1.7rem] leading-none tracking-[-0.015em] text-ink">
                  {step.title}
                </h4>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
