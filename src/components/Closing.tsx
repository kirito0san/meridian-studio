import { CONTACT_EMAIL, FOOTER_GROUPS } from "@/data/site";
import { Asterisk, Icon, Logo } from "./Icons";
import { Reveal } from "./ui";

export function Cta({ onOpenInquiry }: { onOpenInquiry: () => void }) {
  return (
    <section id="contact" className="pb-4 pt-4 sm:pb-8 sm:pt-6">
      <div className="wrap">
        <Reveal
          variant="scale"
          className="on-dark relative overflow-hidden rounded-[34px] bg-ink px-6 py-14 text-paper sm:rounded-[40px] sm:px-12 sm:py-20 lg:px-16 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(215,242,75,0.32),rgba(215,242,75,0))]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(192,122,88,0.22),rgba(192,122,88,0))]"
          />
          <Asterisk
            className="pointer-events-none absolute right-12 top-12 hidden h-[7rem] w-[7rem] animate-spin-slow text-lime/25 lg:block"
          />

          <div className="relative max-w-5xl">
            <p className="eyebrow flex items-center gap-2.5 text-lime">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
              Next start date — May 2026
            </p>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2.7rem,6vw,5.1rem)] font-normal leading-[0.93] tracking-[-0.028em]">
              Let&rsquo;s put your next site <em className="italic text-lime">on the map.</em>
            </h2>
            <p className="mt-7 max-w-[34rem] text-[16px] leading-relaxed text-paper/70">
              Tell us where you are and where you need to be. We&rsquo;ll come back within one
              business day with honest thoughts, a rough shape for the project and a clear next
              step — no pitch deck required.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="button" onClick={onOpenInquiry} className="btn btn-lime">
                Start a project
                <Icon name="arrow-up-right" className="arrow h-4 w-4" />
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="link-underline text-[14.5px] text-paper/80 transition-colors hover:text-paper"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <ul className="mt-12 flex flex-wrap gap-x-9 gap-y-3 border-t border-paper/12 pt-7 text-[12.5px] text-paper/55">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Replies within one business day
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Fixed scope, fixed price
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Two project slots for Q2
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pb-10 pt-14 sm:pb-12 sm:pt-20">
      <div className="wrap">
        <div className="grid gap-10 border-b border-line pb-11 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          <div>
            <a
              href="#top"
              aria-label="Meridian Studio, back to top"
              className="inline-flex items-center gap-2.5 text-ink"
            >
              <Logo className="h-9 w-9" />
              <span className="font-display text-[1.55rem] leading-none tracking-[-0.01em]">
                meridian
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-muted">
                studio
              </span>
            </a>
            <p className="mt-5 max-w-[19rem] text-[14px] leading-relaxed text-muted">
              An independent web studio in Lisbon, designing and building sites for brands that
              mean business.
            </p>
            <p className="mt-6 text-[13px] leading-relaxed text-muted">
              Rua da Boavista 84
              <br />
              1200-068 Lisbon, Portugal
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="eyebrow text-muted">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="link-underline break-words text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meridian Studio. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-2">
            Designed &amp; built in Lisbon
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime-deep" />
            Working worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
