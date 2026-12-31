import { useState } from "react";
import { cn } from "@/utils/cn";
import { CONTACT_EMAIL, FAQS } from "@/data/site";
import { Icon } from "./Icons";
import { Reveal, SectionIntro } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionIntro
            eyebrow="Questions"
            title={
              <>
                Good to know <em className="italic">before</em> we start.
              </>
            }
            copy="Everything founders usually ask in the first call. If your question isn't here, ask it directly — we reply within a business day."
          />
          <Reveal delay={220} className="mt-8">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">
              <Icon name="mail" className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="border-t border-ink/15">
            {FAQS.map((item, index) => {
              const isOpen = open === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={item.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left sm:py-6"
                    >
                      <span
                        className={cn(
                          "font-display text-[1.4rem] leading-[1.15] tracking-[-0.012em] transition-colors duration-300 sm:text-[1.65rem]",
                          isOpen ? "text-ink" : "text-ink/70 hover:text-ink"
                        )}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500",
                          isOpen
                            ? "rotate-45 border-ink bg-lime text-ink"
                            : "border-ink/15 text-ink"
                        )}
                      >
                        <Icon name="plus" className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="acc-panel"
                    data-open={isOpen}
                  >
                    <div>
                      <p className="max-w-[58ch] pb-6 pr-8 text-[15px] leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
