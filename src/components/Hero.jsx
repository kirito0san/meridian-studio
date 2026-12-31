import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] };

  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line bg-paper">
      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="lg:col-span-5"
        >
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-7 bg-accent" aria-hidden="true" />
            Digital solutions &amp; web development
          </p>
          <h1
            id="hero-title"
            className="font-display text-[2.6rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.35rem]"
          >
            A reliable website, built around your business.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Meridian Studio designs and develops clear, fast websites and web applications — from
            first sketch to long-term care.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              Start a project
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#work" className="btn-secondary">
              See selected work
            </a>
          </div>
          <p className="mt-7 text-sm text-muted">
            Design, development, and ongoing support in one place.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: reducedMotion ? 0 : 0.1 }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-md border border-line bg-[#F1EFE9] shadow-frame">
            <img
              src="/images/hero-preview.svg"
              width="1200"
              height="760"
              loading="eager"
              decoding="async"
              alt="Browser preview of an architecture studio homepage with a two-column layout, editorial typography, and a project grid"
              className="block h-auto w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
