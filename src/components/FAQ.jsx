import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { faqs } from '../data/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-space border-y border-line bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Common questions"
            description="A few practical details about how we work."
          />
          <p className="mt-6 text-sm text-body">
            Have something else in mind?{' '}
            <a
              href="#contact"
              className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Send us a note
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-button-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>{item.question}</span>
                      <Plus
                        size={18}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-45 text-accent' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                    style={{ visibility: isOpen ? 'visible' : 'hidden', overflow: 'hidden' }}
                  >
                    <p className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-body">
                      {item.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
