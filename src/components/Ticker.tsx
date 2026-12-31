import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { CLIENTS, STATS } from "@/data/site";
import { Asterisk } from "./Icons";
import { Counter, Reveal } from "./ui";

const SERVICES = ["Strategy", "Identity", "Web design", "Development", "Motion", "Conversion"];

/** Dark, full-bleed ticker of what the studio does. Decorative. */
export function Ticker() {
  return (
    <div className="marquee border-y border-ink bg-ink py-4 text-paper sm:py-5" aria-hidden="true">
      <div className="marquee-track" style={{ "--marquee-duration": "34s" } as CSSProperties}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
            {SERVICES.map((word) => (
              <span key={word} className="flex shrink-0 items-center gap-8 sm:gap-12">
                <span className="font-display text-[1.7rem] leading-none tracking-[-0.01em] sm:text-[2.15rem]">
                  {word}
                </span>
                <Asterisk className="h-4 w-4 shrink-0 text-lime sm:h-[1.05rem] sm:w-[1.05rem]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const WORDMARK_STYLES = [
  "font-display text-[1.6rem] leading-none tracking-[-0.01em]",
  "text-[11.5px] font-semibold uppercase leading-none tracking-[0.26em]",
  "font-display text-[1.6rem] italic leading-none",
];

/** Slow, reverse-scrolling row of client wordmarks. */
export function Clients() {
  return (
    <section aria-label="Selected clients" className="border-b border-line py-9 sm:py-11">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <p className="eyebrow shrink-0 text-muted">Trusted by teams at</p>
        <div className="marquee min-w-0 w-full">
          <div className="marquee-track reverse" style={{ "--marquee-duration": "54s" } as CSSProperties}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              >
                {CLIENTS.map((name, index) => (
                  <span
                    key={name}
                    className={cn(
                      "shrink-0 whitespace-nowrap text-ink/55",
                      WORDMARK_STYLES[index % WORDMARK_STYLES.length]
                    )}
                  >
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four numbers that count up as they come into view. */
export function Stats() {
  return (
    <section aria-label="Studio results in numbers" className="border-b border-line">
      <div className="wrap grid grid-cols-2 gap-y-9 py-10 sm:py-12 lg:grid-cols-4 lg:gap-y-0">
        {STATS.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 90}
            className={cn(
              "lg:px-8",
              index === 0 && "lg:pl-0",
              index > 0 && "lg:border-l lg:border-line"
            )}
          >
            <p className="font-display text-[clamp(2.7rem,5vw,3.6rem)] leading-none tracking-[-0.02em] text-ink">
              <Counter
                to={stat.value}
                decimals={stat.decimals}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            </p>
            <p className="mt-2.5 max-w-[15rem] text-[13px] leading-snug text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
