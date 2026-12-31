export default function SectionHeading({ id, eyebrow, title, description, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2
        id={id}
        className="font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-body">{description}</p>}
    </div>
  );
}
