import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { useInView } from "@/lib/hooks";
import { IMG, TESTIMONIALS } from "@/data/site";
import { Icon, RingText, Star } from "./Icons";

export function Hero({ onOpenInquiry }: { onOpenInquiry: () => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const { ref: headingRef, inView } = useInView<HTMLHeadingElement>({
    threshold: 0.2,
    rootMargin: "0px",
  });

  /* One scroll listener drives the hero parallax through a single CSS variable. */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      el.style.setProperty("--hp", Math.min(window.scrollY / vh, 1.3).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const line = (delay: number): CSSProperties => ({ "--line-delay": `${delay}ms` }) as CSSProperties;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      {/* ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-56 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(215,242,75,0.42),rgba(215,242,75,0))]" />
        <div className="absolute -left-48 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(192,122,88,0.22),rgba(192,122,88,0))]" />
      </div>

      <div className="wrap relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">
          {/* ------------------------------ copy ------------------------------ */}
          <div>
            <div className="reveal is-in inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-cream/70 px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.01em] text-ink-soft backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-deep opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-deep" />
              </span>
              Booking May 2026 · two project slots left
            </div>

            <h1
              ref={headingRef}
              className="mt-7 font-display text-[clamp(3rem,5.6vw,4.55rem)] font-normal leading-[0.9] tracking-[-0.028em] text-ink"
            >
              <span className={cn("line", inView && "is-in")}>
                <span style={line(80)}>Websites that</span>
              </span>
              <span className={cn("line", inView && "is-in")}>
                <span style={line(190)}>make you</span>
              </span>
              <span className={cn("line", inView && "is-in")}>
                <span style={line(300)}>
                  <em className="relative inline-block pr-[0.06em] italic">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[-0.05em] bottom-[0.12em] h-[0.3em] -rotate-[1.2deg] rounded-[3px] bg-lime"
                    />
                    <span className="relative">impossible</span>
                  </em>
                </span>
              </span>
              <span className={cn("line", inView && "is-in")}>
                <span style={line(410)}>to ignore.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-[31rem] text-[16px] leading-relaxed text-muted sm:text-[17px]">
              Meridian is a small senior studio designing and building websites that look distinct —
              and perform even better. Strategy, design and development under one roof, shipped in
              weeks instead of quarters.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onOpenInquiry} className="btn btn-primary">
                Start a project
                <Icon name="arrow-up-right" className="arrow h-4 w-4" />
              </button>
              <a href="#work" className="btn btn-ghost">
                See our work
                <Icon name="arrow-down" className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
              <div className="flex -space-x-2.5">
                {TESTIMONIALS.slice(0, 3).map((person) => (
                  <img
                    key={person.name}
                    src={person.avatar}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 rounded-full border-2 border-paper object-cover"
                  />
                ))}
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-paper bg-ink text-[10px] font-semibold text-paper">
                  32+
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-ink">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3 w-3" />
                  ))}
                  <span className="ml-1.5 text-[12.5px] font-semibold">4.9/5</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-muted">
                  from 32 founders &amp; marketing leads
                </p>
              </div>
            </div>
          </div>

          {/* --------------------------- browser mockup --------------------------- */}
          <div className="relative mx-auto w-full max-w-[34rem] lg:mt-0 lg:max-w-none">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-10">
              <div className="absolute right-[-4%] top-[-2%] h-[66%] w-[66%] rounded-full bg-[radial-gradient(closest-side,rgba(215,242,75,0.5),rgba(215,242,75,0))]" />
              <div className="absolute bottom-[-4%] left-[-2%] h-[50%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(192,122,88,0.28),rgba(192,122,88,0))]" />
            </div>

            {/* stacked paper sheets behind the screen */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-[-1.6rem] top-9 rounded-[28px] border border-ink/10 bg-cream/60 shadow-[0_30px_60px_-45px_rgba(19,18,15,0.5)]"
              style={{ transform: "translate3d(0, calc(var(--hp, 0) * 20px), 0) rotate(2.4deg)" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-5 bottom-[-0.7rem] top-5 rounded-[26px] border border-ink/10 bg-paper-deep/70"
              style={{ transform: "translate3d(0, calc(var(--hp, 0) * 12px), 0) rotate(-1.4deg)" }}
            />

            {/* the site itself */}
            <div
              className="relative"
              style={{ transform: "translate3d(0, calc(var(--hp, 0) * -30px), 0)" }}
            >
              <div className="relative -rotate-[1.2deg] rounded-[24px] border border-ink/10 bg-cream/95 p-2 shadow-[0_50px_90px_-45px_rgba(19,18,15,0.55)] backdrop-blur-sm sm:p-2.5">
                <div className="flex items-center gap-2 px-2 pb-2 pt-1">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-ink/15" />
                    <span className="h-2 w-2 rounded-full bg-ink/15" />
                    <span className="h-2 w-2 rounded-full bg-ink/15" />
                  </span>
                  <span className="mx-auto flex items-center gap-1.5 rounded-full bg-ink/[0.05] px-3 py-1 text-[10px] font-medium text-muted">
                    <Icon name="lock" className="h-2.5 w-2.5" />
                    lumenandoat.com
                  </span>
                  <span aria-hidden="true" className="h-2 w-6" />
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-[17px] bg-paper-deep">
                  <img
                    src={IMG.heroStore}
                    alt="Homepage preview for Lumen & Oat: a still life of pale ceramics, a limestone plinth and a terracotta vase"
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: "62% 58%" }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(152deg,rgba(19,18,15,0.82)_0%,rgba(19,18,15,0.5)_26%,rgba(19,18,15,0)_56%)]"
                  />

                  <div className="relative flex h-full flex-col p-4 text-paper sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[15px] leading-none">Lumen &amp; Oat</span>
                      <span className="hidden items-center gap-3 text-[9px] font-medium uppercase tracking-[0.16em] text-paper/80 sm:flex">
                        <span>Shop</span>
                        <span>Journal</span>
                        <span>About</span>
                      </span>
                      <span className="rounded-full border border-paper/35 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-paper">
                        Bag · 2
                      </span>
                    </div>

                    <div className="mt-5 max-w-[19rem] sm:mt-6">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-paper/75 sm:text-[10px]">
                        The slow morning edit
                      </p>
                      <p className="mt-2 font-display text-[1.6rem] leading-[0.95] tracking-[-0.015em] sm:text-[2rem]">
                        Objects for slower mornings.
                      </p>
                      <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-[10.5px] font-medium text-ink sm:text-[11.5px]">
                        Shop the collection
                        <Icon name="arrow-up-right" className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* floating result card (sm and up — sits over the lower-left of the mockup) */}
            <div
              className="absolute bottom-5 left-[-0.5rem] z-10 hidden w-[14rem] sm:block sm:bottom-[-1.5rem] sm:left-[-1.5rem] sm:w-[15.5rem] lg:bottom-[-2rem] lg:left-[-2rem] xl:w-[16.5rem]"
              style={{ transform: "translate3d(0, calc(var(--hp, 0) * 38px), 0)" }}
            >
              <ResultCard tilt />
            </div>

            {/* spinning seal */}
            <div
              className="absolute right-[-1rem] top-[-2.75rem] z-10 hidden h-28 w-28 sm:block lg:right-[-1.75rem] lg:top-[-3.25rem]"
              style={{ transform: "translate3d(0, calc(var(--hp, 0) * 52px), 0)" }}
            >
              <div className="relative grid h-full w-full place-items-center rounded-full bg-lime text-ink shadow-[0_26px_45px_-24px_rgba(19,18,15,0.5)]">
                <span className="absolute inset-0 animate-spin-slow">
                  <RingText text="DESIGN × BUILD × GROWTH × " size={7} />
                </span>
                <Icon name="arrow-down" className="h-5 w-5 -rotate-45" />
              </div>
            </div>

            {/* static copy of the result card on small screens */}
            <div className="mt-5 flex sm:hidden">
              <ResultCard tilt className="w-[16rem]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The "+41% conversion lift" card that overlaps the hero mockup. */
function ResultCard({ tilt = false, className }: { tilt?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ink/10 bg-cream/95 p-4 shadow-[0_34px_60px_-32px_rgba(19,18,15,0.55)] backdrop-blur-sm sm:p-5",
        tilt && "-rotate-[2.2deg]",
        className
      )}
    >
      <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-muted">
        Average after launch
      </p>
      <div className="mt-2 flex items-end gap-2.5">
        <span className="font-display text-[2.6rem] leading-[0.8] tracking-[-0.02em] text-ink">
          +41%
        </span>
        <span className="pb-0.5 text-[12px] leading-snug text-muted">
          conversion
          <br />
          lift
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[11.5px] text-ink-soft">
        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-lime-deep" />
        Lighthouse 98 · LCP 0.9s
      </div>
    </div>
  );
}
