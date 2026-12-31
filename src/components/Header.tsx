import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { useScrollProgress } from "@/lib/hooks";
import { CONTACT_EMAIL, NAV } from "@/data/site";
import { Icon, Logo } from "./Icons";

function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className="h-full origin-left bg-lime-deep"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function Header({ onOpenInquiry }: { onOpenInquiry: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  /* condensed pill after a little scroll */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 140) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* highlight the nav item for the section in view */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = NAV.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  /* mobile sheet: lock scroll, close on Escape or when resizing up */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="wrap">
          <div
            className={cn(
              "mt-3 flex items-center justify-between gap-3 rounded-full pl-4 pr-2.5 transition-all duration-500 sm:pl-5",
              scrolled || open
                ? "border border-ink/[0.07] bg-paper/[0.95] py-2 shadow-[0_18px_45px_-34px_rgba(19,18,15,0.45)] backdrop-blur-2xl backdrop-saturate-150"
                : "border border-transparent py-3"
            )}
          >
            <a
              href="#top"
              aria-label="Meridian Studio, back to top"
              className="flex shrink-0 items-center gap-2.5 text-ink"
            >
              <Logo className="h-8 w-8" />
              <span className="font-display text-[1.4rem] leading-none tracking-[-0.01em]">meridian</span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.26em] text-muted sm:inline">
                studio
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {NAV.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "link-underline text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-300",
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn btn-primary hidden px-5 py-2.5 text-[13.5px] sm:inline-flex"
              >
                Start a project
                <Icon name="arrow-up-right" className="arrow h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink hover:bg-cream lg:hidden"
              >
                <span aria-hidden="true" className="relative block h-3 w-4">
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300",
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300",
                      open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* mobile navigation sheet */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cn("fixed inset-0 z-40 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-x-3 top-[4.75rem] origin-top rounded-[26px] border border-ink/10 bg-paper p-6 shadow-[0_40px_80px_-40px_rgba(19,18,15,0.6)] transition-all duration-500 sm:inset-x-5 sm:p-8",
            open ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-[0.98] opacity-0"
          )}
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-line">
            {NAV.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${110 + index * 45}ms` : "0ms" }}
                className={cn(
                  "flex items-baseline justify-between py-4 font-display text-[2rem] leading-none text-ink transition-all duration-500",
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                )}
              >
                {item.label}
                <span className="text-[11px] font-medium tracking-[0.18em] text-muted">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenInquiry();
              }}
              className="btn btn-primary w-full"
            >
              Start a project
              <Icon name="arrow-up-right" className="arrow h-4 w-4" />
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => setOpen(false)}
              className="link-underline self-center text-[13.5px] text-muted"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
