export default function BrandMark({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="5" fill="#17262E" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="#FAF9F6" strokeWidth="1.5" />
      <path d="M16 7v18" stroke="#FAF9F6" strokeWidth="1.5" />
      <path d="M8 16h16" stroke="#FAF9F6" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}
