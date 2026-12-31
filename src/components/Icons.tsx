import { cn } from "@/utils/cn";

const PATHS = {
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 4.5v14" />
      <path d="m6.5 13 5.5 5.5L17.5 13" />
    </>
  ),
  check: <path d="m4.8 12.6 4.4 4.4L19.3 6.9" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  close: (
    <>
      <path d="m6.2 6.2 11.6 11.6" />
      <path d="M17.8 6.2 6.2 17.8" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.6" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.2 8.6 4.6L12 12.4 3.4 7.8z" />
      <path d="m3.4 12.3 8.6 4.6 8.6-4.6" />
      <path d="m3.4 16.6 8.6 4.6 8.6-4.6" />
    </>
  ),
  code: (
    <>
      <path d="m9 7.2-4.8 4.8L9 16.8" />
      <path d="m15 7.2 4.8 4.8L15 16.8" />
    </>
  ),
  grid: (
    <>
      <rect x="3.6" y="3.6" width="7" height="7" rx="1.6" />
      <rect x="13.4" y="3.6" width="7" height="7" rx="1.6" />
      <rect x="3.6" y="13.4" width="7" height="7" rx="1.6" />
      <rect x="13.4" y="13.4" width="7" height="7" rx="1.6" />
    </>
  ),
  spark: (
    <>
      <path d="m11 3 1.8 4.8L17.6 9.6l-4.8 1.8L11 16.2 9.2 11.4 4.4 9.6l4.8-1.8z" />
      <path d="m18.4 15 .8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" />
    </>
  ),
  chart: (
    <>
      <path d="M4.5 4.5V19.5h15" />
      <path d="m8 15.2 3.4-4.1 2.9 2.4 4.3-5.9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.6" />
      <path d="m3.9 7.2 8.1 5.9 8.1-5.9" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("h-5 w-5", className)}
    >
      {PATHS[name]}
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <path d="M12 3.2l2.65 5.5 6 .82-4.38 4.3 1.08 6.03L12 17.02l-5.35 2.83 1.08-6.03L3.35 9.52l6-.82z" />
    </svg>
  );
}

export function Asterisk({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="m5.6 5.6 12.8 12.8" />
      <path d="M18.4 5.6 5.6 18.4" />
    </svg>
  );
}

/** Meridian wordmark symbol: a globe circle, meridian ellipse and a north point. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8", className)}>
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <ellipse cx="16" cy="16" rx="6.6" ry="10.5" fill="none" stroke="#d7f24b" strokeWidth="1.8" />
      <path d="M5.5 16h21" stroke="#d7f24b" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="5.5" r="2.5" fill="#d7f24b" />
    </svg>
  );
}

/**
 * Text set around a circle. Characters are positioned individually so the ring
 * always closes perfectly, whatever the font metrics.
 */
export function RingText({
  text,
  size = 6.5,
  className,
}: {
  text: string;
  size?: number;
  className?: string;
}) {
  const chars = Array.from(text);
  const step = 360 / Math.max(chars.length, 1);
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 block", className)}
      style={{ fontSize: `${size * 0.105}rem` }}
    >
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="absolute left-1/2 top-1/2 block font-semibold uppercase leading-none"
          style={{
            transform: `translate(-50%, -50%) rotate(${(i * step).toFixed(3)}deg) translateY(-${(size * 0.39).toFixed(3)}rem)`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
