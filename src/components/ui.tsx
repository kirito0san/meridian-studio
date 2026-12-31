import { createElement, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useInView, prefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Reveal — fades, lifts and unblurs content as it scrolls into view   */
/* ------------------------------------------------------------------ */

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "scale";
  as?: "div" | "section" | "article" | "figure" | "ul" | "li" | "header" | "footer" | "span";
};

export function Reveal({ children, className, delay = 0, variant = "up", as = "div" }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
  return createElement(
    as as string,
    {
      ref,
      className: cn("reveal", inView && "is-in", className),
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
      "data-variant": variant,
    },
    children
  );
}

/* ------------------------------------------------------------------ */
/* SectionIntro — eyebrow + display heading + supporting copy          */
/* ------------------------------------------------------------------ */

export function SectionIntro({
  eyebrow,
  title,
  copy,
  dark = false,
  className,
  copyClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: ReactNode;
  dark?: boolean;
  className?: string;
  copyClassName?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className={cn("eyebrow flex items-center gap-2.5", dark ? "text-paper/55" : "text-muted")}>
          <span className={cn("inline-block h-1.5 w-1.5 rounded-full", dark ? "bg-lime" : "bg-lime-deep")} />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={cn(
            "mt-5 font-display text-[clamp(2.35rem,5vw,4.05rem)] font-normal leading-[0.97] tracking-[-0.022em] text-balance",
            dark ? "text-paper" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {copy ? (
        <Reveal delay={170}>
          <p
            className={cn(
              "mt-5 max-w-xl text-[15.5px] leading-relaxed",
              dark ? "text-paper/65" : "text-muted",
              copyClassName
            )}
          >
            {copy}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter — animates a number up when it scrolls into view            */
/* ------------------------------------------------------------------ */

export function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1700,
  className,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.35, rootMargin: "0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(to * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
