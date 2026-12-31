import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { projectTypes } from '../data/content';

const initialValues = { name: '', email: '', projectType: '', message: '', website: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.projectType) errors.projectType = 'Please choose a project type.';
  if (!values.message.trim()) errors.message = 'Please tell us briefly about your project.';
  return errors;
}

const fieldBase =
  'on-dark w-full rounded-sm border bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 transition-colors focus:bg-white/[0.09] focus:outline-none';

export default function ContactCTA() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const updateField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    // Honeypot: silently accept automated submissions without sending anything.
    if (values.website.trim()) {
      setValues(initialValues);
      setStatus('preview');
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (!endpoint) {
      setValues(initialValues);
      setStatus('preview');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          projectType: values.projectType,
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setValues(initialValues);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (field) =>
    `${fieldBase} ${errors[field] ? 'border-[#F0B6A8]' : 'border-white/20 focus:border-[#9CCBC3]'}`;
  const describedBy = (field) => (errors[field] ? `contact-${field}-error` : undefined);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-space bg-night text-white">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-4 !text-[#9CCBC3]">Get in touch</p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl"
          >
            Tell us what you&apos;re planning.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
            Share a few details about your project and we&apos;ll reply with next steps and a
            few clarifying questions.
          </p>

          <div className="mt-10 border-t border-white/15 pt-7">
            <h3 className="text-sm font-semibold text-white">What helps us respond</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {[
                'A short description of what you need',
                'Any existing website or brand materials',
                'A rough sense of your timeline',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#9CCBC3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {status === 'sent' || status === 'preview' ? (
            <div
              role="status"
              className="on-dark rounded-sm border border-white/20 bg-white/[0.06] p-8"
            >
              <h3 className="font-display text-2xl font-normal text-white">
                {status === 'sent' ? 'Thank you — your enquiry was sent.' : 'Preview mode'}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">
                {status === 'sent'
                  ? 'We have your details and will get back to you with next steps.'
                  : 'Your details passed validation, but no message was sent. Connect VITE_CONTACT_ENDPOINT in your environment to enable form delivery.'}
              </p>
              <button
                type="button"
                className="on-dark mt-6 inline-flex items-center gap-2 rounded-sm border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                onClick={() => setStatus('idle')}
              >
                Write another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white/90">
                    Name <span className="text-[#E7B19F]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={updateField('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={describedBy('name')}
                    placeholder="Your name"
                    className={fieldClass('name')}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#F0B6A8]">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white/90">
                    Email <span className="text-[#E7B19F]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={updateField('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={describedBy('email')}
                    placeholder="you@company.com"
                    className={fieldClass('email')}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#F0B6A8]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-projectType"
                  className="mb-2 block text-sm font-medium text-white/90"
                >
                  Project type <span className="text-[#E7B19F]">*</span>
                </label>
                <select
                  id="contact-projectType"
                  name="projectType"
                  required
                  value={values.projectType}
                  onChange={updateField('projectType')}
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={describedBy('projectType')}
                  className={fieldClass('projectType')}
                >
                  <option value="" className="text-ink">
                    Select an option
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="text-ink">
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p id="contact-projectType-error" className="mt-1.5 text-xs text-[#F0B6A8]">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white/90">
                  Project details <span className="text-[#E7B19F]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={updateField('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={describedBy('message')}
                  placeholder="A brief outline of what you would like to build or improve."
                  className={`${fieldClass('message')} resize-y`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#F0B6A8]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot field hidden from users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={updateField('website')}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-sm text-[#F0B6A8]">
                  We could not send your enquiry right now. Please try again.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="on-dark inline-flex items-center justify-center gap-2 rounded-sm bg-[#E6F0ED] px-6 py-3 text-sm font-medium text-night transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                  {status !== 'submitting' && <ArrowRight size={16} aria-hidden="true" />}
                </button>
                <p className="text-xs text-white/55">
                  We only use these details to reply to your enquiry.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
