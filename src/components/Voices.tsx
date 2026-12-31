import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { TESTIMONIALS } from "@/data/site";
import { prefersReducedMotion } from "@/lib/hooks";
import { Icon, Star } from "./Icons";
import { Reveal, SectionIntro } from "./ui";

export function Voices() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  /* gentle autoplay — pauses on hover/focus and respects reduced motion */
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % total), 7000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const go = (direction: number) => setIndex((value) => (value + direction + total) % total);

  return (
    <section id="voices" className="py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <SectionIntro
            eyebrow="Client voices"
            title={
              <>
                Words from the <em className="italic">other</em> side of launch.
              </>
            }
            copy="We asked clients to be blunt. These are the lines they let us publish — unedited, with the numbers to back them up."
          />
          <Reveal delay={240}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-ink">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="text-[13px] text-muted">
                <span className="font-semibold text-ink">4.9 average</span> across 32 reviews
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={120} className="mt-12 sm:mt-14">
          <div
            className="on-dark relative overflow-hidden rounded-[32px] bg-ink p-7 text-paper sm:p-12 lg:p-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(215,242,75,0.3),rgba(215,242,75,0))]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(closest-side,rgba(192,122,88,0.22),rgba(192,122,88,0))]"
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-6">
                <span
                  aria-hidden="true"
                  className="font-display text-[5rem] leading-[0.55] text-lime sm:text-[6.5rem]"
                >
                  &ldquo;
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous testimonial"
                    className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-paper transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    <Icon name="arrow-up-right" className="h-4 w-4 rotate-[135deg]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next testimonial"
                    className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-paper transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    <Icon name="arrow-up-right" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </div>

              <figure key={index} className="animate-quote-in">
                <blockquote className="mt-2 max-w-[54rem] font-display text-[clamp(1.65rem,3.3vw,2.65rem)] leading-[1.1] tracking-[-0.015em] text-balance">
                  {active.quote}
                </blockquote>
                <figcaption className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-5">
                  <img
                    src={active.avatar}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-lime/70 ring-offset-2 ring-offset-ink"
                  />
                  <div>
                    <p className="text-[15px] font-medium">{active.name}</p>
                    <p className="mt-0.5 text-[13px] text-paper/60">{active.role}</p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-[12.5px] font-medium text-lime">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
                    {active.metric}
                  </span>
                </figcaption>
              </figure>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-paper/12 pt-7">
                <div className="flex items-center gap-2.5" role="group" aria-label="Choose a testimonial">
                  {TESTIMONIALS.map((person, personIndex) => (
                    <button
                      key={person.name}
                      type="button"
                      onClick={() => setIndex(personIndex)}
                      aria-label={`Show testimonial from ${person.name}`}
                      aria-pressed={personIndex === index}
                      className={cn(
                        "relative h-11 w-11 overflow-hidden rounded-full transition-all duration-500",
                        personIndex === index
                          ? "ring-2 ring-lime ring-offset-2 ring-offset-ink"
                          : "opacity-55 ring-1 ring-paper/20 hover:opacity-100"
                      )}
                    >
                      <img
                        src={person.avatar}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-paper/55">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
