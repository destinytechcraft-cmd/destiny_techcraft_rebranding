import { FormEvent, useState } from 'react';
import { HairlineDivider, MaskedHeadline } from '../components/MotionPrimitives';

const SERVICE_OPTIONS = [
  'Branding & Identity',
  'Website & Technology',
  'Marketing & Growth',
  'Media & Production',
] as const;

interface BriefFormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
}

interface FormErrors {
  services?: string;
  fullName?: string;
  email?: string;
}

const INITIAL_FORM: BriefFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Branding & Identity',
    'Website & Technology',
  ]);
  const [form, setForm] = useState<BriefFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    services: string[];
    form: BriefFormState;
  } | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) => {
      const next = prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service];
      if (next.length > 0 && errors.services) {
        setErrors((curr) => ({ ...curr, services: undefined }));
      }
      return next;
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service.';
    }
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedBrief({
      services: [...selectedServices],
      form: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        notes: form.notes.trim(),
      },
    });
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setForm(INITIAL_FORM);
    setSelectedServices(['Branding & Identity', 'Website & Technology']);
    setErrors({});
  };

  const buildWhatsAppText = (services: string[], data: BriefFormState) => {
    const servicesLine = services.length > 0 ? services.join(', ') : 'General Inquiry';
    return [
      "Hi Destiny TechCraft, I'd like to discuss a project.",
      `Services: ${servicesLine}`,
      `Name: ${data.fullName.trim()}`,
      `Company: ${data.company.trim()}`,
      `Brief: ${data.notes.trim()}`,
    ].join('\n');
  };

  const whatsappHref = (() => {
    const activeServices = submittedBrief ? submittedBrief.services : selectedServices;
    const activeData = submittedBrief ? submittedBrief.form : form;
    const message = buildWhatsAppText(activeServices, activeData);
    return `https://wa.me/918237879978?text=${encodeURIComponent(message)}`;
  })();

  return (
    <main className="flex-1">
      {/* 2. CONTACT SPLIT SECTION (LIGHT — 12-COLUMN EDITORIAL SPLIT) */}
      <section id="contact-split" className="w-full bg-surface pt-section-lg pb-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-section-md items-start">
          {/* Left Column (5 cols — Direct Lines & Studio Info) */}
          <div className="lg:col-span-5 flex flex-col gap-section-md">
            <div className="flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm">
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                  START A CONVERSATION
                </span>
              </div>

              <MaskedHeadline
                as="h1"
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
              >
                Let’s build something together.
              </MaskedHeadline>

              <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-md">
                Tell us what you’re building or looking to grow. You’ll speak directly with our
                core team — no sales scripts, just a clear conversation.
              </p>
            </div>

            {/* Clean 1px #DCDCD6 Divided Contact Rows */}
            <div>
              <HairlineDivider />
              <ul>
                <li className="py-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    EMAIL
                  </span>
                  <a
                    href="mailto:destinytechcraft@gmail.com"
                    className="font-headline text-title-lg text-on-surface hover:text-on-surface-muted transition-colors duration-state-change"
                  >
                    destinytechcraft@gmail.com
                  </a>
                </li>
                <li>
                  <HairlineDivider />
                </li>

                <li className="py-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    PHONE / WHATSAPP
                  </span>
                  <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-md text-on-surface tabular-nums">
                    <a
                      href="tel:+918237879978"
                      className="hover:text-on-surface-muted transition-colors duration-state-change"
                    >
                      +91 82378 79978
                    </a>
                    <span className="text-on-surface-muted">·</span>
                    <a
                      href="tel:+917666076922"
                      className="hover:text-on-surface-muted transition-colors duration-state-change"
                    >
                      +91 76660 76922
                    </a>
                  </div>
                </li>
                <li>
                  <HairlineDivider />
                </li>

                <li className="py-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    STUDIO
                  </span>
                  <div className="flex flex-wrap items-center gap-gutter-xs font-body text-body-md text-on-surface">
                    <span>India (destinytechcraft.in)</span>
                    <span className="text-on-surface-muted">·</span>
                    <a
                      href="https://destinytechcraft.tech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-gutter-xs underline underline-offset-4 hover:text-on-surface-muted transition-colors duration-state-change"
                    >
                      <span>International Clients</span>
                      <span
                        className="inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span>destinytechcraft.tech</span>
                    </a>
                  </div>
                </li>
              </ul>
              <HairlineDivider />
            </div>
          </div>

          {/* Right Column (7 cols — Minimalist Project Brief Form) */}
          <div id="project-brief" className="lg:col-span-7 lg:pl-gutter-xl">
            {submittedBrief ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-outline p-gutter-xl flex flex-col gap-gutter-xl rounded-none bg-surface"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="inline-flex items-center gap-gutter-sm">
                    <span
                      className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                      INQUIRY RECEIVED
                    </span>
                  </div>
                  <MaskedHeadline
                    as="h2"
                    className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
                  >
                    Thank you, {submittedBrief.form.fullName}. We&apos;ve got your brief.
                  </MaskedHeadline>
                  <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
                    Our core team will review your details and get back to you within 24 hours.
                  </p>
                </div>

                <div>
                  <HairlineDivider />
                  <div className="pt-gutter-lg flex flex-wrap items-center gap-gutter-xl">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-on-surface-muted hover:border-on-surface-muted cursor-pointer"
                    >
                      <span className="font-label text-label-lg">Send another inquiry</span>
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-on-surface-muted hover:border-on-surface-muted"
                    >
                      <span className="font-label text-label-lg">Follow up on WhatsApp</span>
                      <span
                        className="font-label text-label-lg inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-section-md">
                {/* Step 01: Service Selector */}
                <div className="flex flex-col gap-gutter-lg">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    <span className="text-accent">01 /</span> WHAT DO YOU NEED HELP WITH?
                  </span>

                  <div className="flex flex-wrap gap-gutter-md" role="group" aria-label="Service selection">
                    {SERVICE_OPTIONS.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          data-service-option
                          aria-pressed={isSelected}
                          onClick={() => toggleService(service)}
                          className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md border rounded-none transition-colors duration-state-change ease-state-change cursor-pointer ${
                            isSelected
                              ? 'bg-primary text-on-primary border-primary'
                              : 'bg-surface text-on-surface border-outline hover:border-primary'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 bg-accent rounded-none shrink-0 ${
                              isSelected ? 'inline-block' : 'hidden'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-label text-label-lg">{service}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <span role="alert" className="font-mono text-mono-sm text-accent">
                      {errors.services}
                    </span>
                  )}
                </div>

                {/* Step 02: Your Details */}
                <div className="flex flex-col gap-gutter-xl">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    <span className="text-accent">02 /</span> YOUR DETAILS
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl gap-y-gutter-xl">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="full-name"
                        className="font-mono text-mono-sm uppercase text-on-surface-muted"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <input
                          id="full-name"
                          name="full-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          placeholder="Aarav Deshmukh"
                          className="peer w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted rounded-none focus:outline-none focus:ring-0 focus:border-outline transition-colors duration-state-change"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
                        />
                      </div>
                      {errors.fullName && (
                        <span role="alert" className="font-mono text-mono-sm text-accent">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="email-address"
                        className="font-mono text-mono-sm uppercase text-on-surface-muted"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          id="email-address"
                          name="email-address"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="aarav@company.in"
                          className="peer w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted rounded-none focus:outline-none focus:ring-0 focus:border-outline transition-colors duration-state-change"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
                        />
                      </div>
                      {errors.email && (
                        <span role="alert" className="font-mono text-mono-sm text-accent">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="phone-number"
                        className="font-mono text-mono-sm uppercase text-on-surface-muted"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <div className="relative">
                        <input
                          id="phone-number"
                          name="phone-number"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+91 98200 12345"
                          className="peer w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted rounded-none focus:outline-none focus:ring-0 focus:border-outline transition-colors duration-state-change"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="company-name"
                        className="font-mono text-mono-sm uppercase text-on-surface-muted"
                      >
                        Company / Brand Name
                      </label>
                      <div className="relative">
                        <input
                          id="company-name"
                          name="company-name"
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, company: e.target.value }))
                          }
                          placeholder="NexGen Retail"
                          className="peer w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted rounded-none focus:outline-none focus:ring-0 focus:border-outline transition-colors duration-state-change"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="project-brief-notes"
                      className="font-mono text-mono-sm uppercase text-on-surface-muted"
                    >
                      Project Brief
                    </label>
                    <div className="relative">
                      <textarea
                        id="project-brief-notes"
                        name="project-brief-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="Tell us about your project, goals, and timeline"
                        className="peer block w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted rounded-none focus:outline-none focus:ring-0 focus:border-outline transition-colors duration-state-change resize-none"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-sm">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary px-gutter-xl py-gutter-md border border-primary rounded-none transition-colors duration-state-change ease-state-change hover:bg-accent hover:border-accent hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                  >
                    <span className="font-label text-label-lg">Start Your Project</span>
                    <span
                      className="font-label text-label-lg inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-on-surface-muted hover:border-on-surface-muted"
                  >
                    <span className="font-label text-label-lg">
                      Or message us directly on WhatsApp
                    </span>
                    <span
                      className="font-label text-label-lg inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
