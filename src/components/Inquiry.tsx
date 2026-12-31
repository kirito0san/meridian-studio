import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/data/site";
import { Icon } from "./Icons";
import { ModalClose } from "./Modal";

type Fields = {
  name: string;
  email: string;
  company: string;
  need: string;
  budget: string;
  message: string;
};

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const NEEDS = ["New website", "Redesign an existing site", "Ongoing design partner", "Not sure yet"];
const BUDGETS = ["Under $5k", "$5k – $10k", "$10k – $25k", "$25k+", "Let's talk"];

export function Inquiry({ context, onClose }: { context?: string; onClose: () => void }) {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    need: NEEDS[0],
    budget: BUDGETS[1],
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const update =
    (key: keyof Fields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = event.target;
      setFields((current) => ({ ...current, [key]: value }));
      if (key === "name" || key === "email" || key === "message") {
        setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: FieldErrors = {};
    if (!fields.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = "Please add a valid email address.";
    if (fields.message.trim().length < 10)
      next.message = "A sentence or two about the project, please.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    timerRef.current = window.setTimeout(() => setStatus("sent"), 900);
  };

  /* ------------------------------ success ------------------------------ */
  if (status === "sent") {
    const firstName = fields.name.trim().split(/\s+/)[0];
    const summary = [fields.need, fields.budget, fields.company.trim() || "No company given"];

    return (
      <div className="relative p-7 sm:p-10">
        <ModalClose onClose={onClose} className="absolute right-5 top-5" />
        <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-ink">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-display text-[clamp(2rem,4vw,2.8rem)] leading-[1] tracking-[-0.02em] text-ink">
          Thanks, {firstName}. <em className="italic">Talk soon.</em>
        </h3>
        <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-muted">
          Your note is in. We&rsquo;ll reply from{" "}
          <span className="font-medium text-ink">{CONTACT_EMAIL}</span> within one business day —
          usually sooner, and always as a real person.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {summary.map((item, index) => (
            <span
              key={index}
              className="rounded-full border border-ink/10 bg-cream px-3.5 py-1.5 text-[12px] text-ink-soft"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="mt-7 text-[12px] leading-relaxed text-muted">
          This is a demo form — nothing left your browser.
        </p>
        <button type="button" onClick={onClose} className="btn btn-primary mt-6 w-full sm:w-auto">
          Back to the site
        </button>
      </div>
    );
  }

  /* ------------------------------- form ------------------------------- */
  return (
    <div className="relative p-6 sm:p-9">
      <ModalClose onClose={onClose} className="absolute right-4 top-4 sm:right-6 sm:top-6" />

      <p className="eyebrow flex items-center gap-2.5 text-muted">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime-deep" />
        Start a project
      </p>
      <h3 className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,2.9rem)] leading-[0.97] tracking-[-0.022em] text-ink">
        Tell us what you&rsquo;re building.
      </h3>
      <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-muted">
        A few lines is plenty. We&rsquo;ll reply within one business day with honest thoughts and a
        clear next step.
      </p>
      {context ? (
        <p className="mt-4 inline-flex rounded-full border border-ink/10 bg-cream px-3.5 py-1.5 text-[12px] text-ink-soft">
          Regarding: {context}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="mb-1.5 block text-[12.5px] font-medium text-ink-soft">
            Name
          </label>
          <input
            id="inq-name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={update("name")}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "inq-name-error" : undefined}
            className="field"
            placeholder="Ada Lovelace"
          />
          {errors.name ? (
            <p id="inq-name-error" className="mt-1.5 text-[12px] text-[#b4432b]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inq-email" className="mb-1.5 block text-[12.5px] font-medium text-ink-soft">
            Email
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={update("email")}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "inq-email-error" : undefined}
            className="field"
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="inq-email-error" className="mt-1.5 text-[12px] text-[#b4432b]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="inq-company"
            className="mb-1.5 block text-[12.5px] font-medium text-ink-soft"
          >
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="inq-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={fields.company}
            onChange={update("company")}
            className="field"
            placeholder="Studio, brand or team"
          />
        </div>

        <div>
          <label htmlFor="inq-need" className="mb-1.5 block text-[12.5px] font-medium text-ink-soft">
            What do you need?
          </label>
          <div className="relative">
            <select
              id="inq-need"
              name="need"
              value={fields.need}
              onChange={update("need")}
              className="field cursor-pointer appearance-none pr-10"
            >
              {NEEDS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
              <Icon name="arrow-down" className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="inq-message"
            className="mb-1.5 block text-[12.5px] font-medium text-ink-soft"
          >
            Project notes
          </label>
          <textarea
            id="inq-message"
            name="message"
            rows={3}
            value={fields.message}
            onChange={update("message")}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "inq-message-error" : undefined}
            className="field resize-y"
            placeholder="What are you launching, what isn't working today, and when would you like to be live?"
          />
          {errors.message ? (
            <p id="inq-message-error" className="mt-1.5 text-[12px] text-[#b4432b]">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inq-budget" className="mb-1.5 block text-[12.5px] font-medium text-ink-soft">
            Budget range
          </label>
          <div className="relative">
            <select
              id="inq-budget"
              name="budget"
              value={fields.budget}
              onChange={update("budget")}
              className="field cursor-pointer appearance-none pr-10"
            >
              {BUDGETS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
              <Icon name="arrow-down" className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="mt-1 flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {status === "sending" ? "Sending…" : "Send project note"}
            <Icon name="arrow-up-right" className="arrow h-4 w-4" />
          </button>
          <p className="text-[12px] leading-relaxed text-muted sm:max-w-[19rem] sm:text-right">
            Demo form — nothing is sent anywhere. Prefer email?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-underline text-ink">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
