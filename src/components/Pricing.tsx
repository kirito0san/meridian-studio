import { useState } from "react";
import { cn } from "@/utils/cn";
import { TIERS } from "@/data/site";
import { Icon } from "./Icons";
import { Reveal, SectionIntro } from "./ui";

const formatPrice = (value: number) => `$${value.toLocaleString("en-US")}`;

export function Pricing({ onOpenInquiry }: { onOpenInquiry: (context?: string) => void }) {
  const [quarterly, setQuarterly] = useState(false);

  return (
    <section id="pricing" className="border-y border-line bg-paper-deep/45 py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionIntro
            eyebrow="Pricing"
            title={
              <>
                Simple plans. <em className="italic">Serious</em> output.
              </>
            }
            copy="Retainers, not estimates — so you always know what you're investing and what you get. Every plan is led by the same senior team, with no onboarding fee and no long lock-in."
          />

          <Reveal delay={200}>
            <div>
              <div
                role="group"
                aria-label="Billing period"
                className="inline-flex rounded-full border border-ink/12 bg-cream p-1"
              >
                <button
                  type="button"
                  onClick={() => setQuarterly(false)}
                  aria-pressed={!quarterly}
                  className={cn(
                    "rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                    !quarterly ? "bg-ink text-paper" : "text-muted hover:text-ink"
                  )}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setQuarterly(true)}
                  aria-pressed={quarterly}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                    quarterly ? "bg-ink text-paper" : "text-muted hover:text-ink"
                  )}
                >
                  Quarterly
                  <span
                    className={cn(
                      "text-[11px] font-semibold",
                      quarterly ? "text-lime" : "text-lime-deep"
                    )}
                  >
                    −10%
                  </span>
                </button>
              </div>
              <p className="mt-3 text-[12.5px] text-muted">
                Switch anytime. Quarterly plans are billed per quarter.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {TIERS.map((tier, index) => {
            const price = quarterly ? Math.round(tier.monthly * 0.9) : tier.monthly;
            const featured = Boolean(tier.featured);

            return (
              <Reveal
                key={tier.name}
                delay={index * 110}
                className={cn("h-full", featured && "lg:-mt-5 lg:mb-5")}
              >
                <article
                  className={cn(
                    "lift on-dark relative flex h-full flex-col rounded-[30px] border p-7 sm:p-8",
                    featured
                      ? "border-ink bg-ink text-paper shadow-[0_45px_90px_-50px_rgba(19,18,15,0.8)]"
                      : "border-ink/12 bg-cream/70"
                  )}
                >
                  {featured ? (
                    <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink">
                      <Icon name="spark" className="h-3 w-3" />
                      Most popular
                    </span>
                  ) : null}

                  <h3
                    className={cn(
                      "font-display text-[2.1rem] leading-none tracking-[-0.015em]",
                      featured ? "text-paper" : "text-ink"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 max-w-[25ch] text-[14px] leading-relaxed sm:min-h-[3.4rem]",
                      featured ? "text-paper/65" : "text-muted"
                    )}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-7 flex items-end gap-2">
                    <span
                      key={price}
                      className={cn(
                        "animate-price-in font-display text-[3.4rem] leading-[0.8] tracking-[-0.03em]",
                        featured ? "text-paper" : "text-ink"
                      )}
                    >
                      {formatPrice(price)}
                    </span>
                    <span
                      className={cn("pb-1.5 text-[13px]", featured ? "text-paper/60" : "text-muted")}
                    >
                      /month
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-4 text-[12.5px] leading-relaxed",
                      featured ? "text-paper/55" : "text-muted"
                    )}
                  >
                    {quarterly
                      ? `Billed quarterly — ${formatPrice(price * 3)} per quarter.`
                      : "Billed monthly. Pause or cancel with 30 days' notice."}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[12.5px] leading-relaxed",
                      featured ? "text-paper/55" : "text-muted"
                    )}
                  >
                    Prices in USD, excluding VAT.
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`${tier.name} plan`)}
                    className={cn("btn mt-7 w-full", featured ? "btn-lime" : "btn-primary")}
                  >
                    {tier.cta}
                    <Icon name="arrow-up-right" className="arrow h-4 w-4" />
                  </button>

                  <ul
                    className={cn(
                      "mt-8 flex flex-1 flex-col gap-3 border-t pt-7",
                      featured ? "border-paper/12" : "border-line"
                    )}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-3 text-[14px] leading-snug",
                          featured ? "text-paper/80" : "text-ink-soft"
                        )}
                      >
                        <Icon
                          name="check"
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            featured ? "text-lime" : "text-ink"
                          )}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={140} className="mt-10">
          <div className="flex flex-col gap-5 rounded-[24px] border border-ink/10 bg-cream/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
            <div>
              <p className="font-display text-[1.55rem] leading-tight tracking-[-0.01em] text-ink">
                Not sure which plan fits?
              </p>
              <p className="mt-1.5 max-w-[42rem] text-[13.5px] leading-relaxed text-muted">
                Tell us what you're working on. We'll point you to the smallest plan that gets it
                done — even if that turns out not to be us.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry("Fit call")}
              className="btn btn-ghost shrink-0"
            >
              Book a 20-min fit call
              <Icon name="arrow-up-right" className="arrow h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
