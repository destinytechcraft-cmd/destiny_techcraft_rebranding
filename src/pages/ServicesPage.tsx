import { useState } from 'react';
import { HairlineDivider, MaskedHeadline } from '../components/MotionPrimitives';

const SERVICES_BREAKDOWN = [
  {
    index: '01 /',
    title: 'Branding & Identity',
    description:
      'Logo design, brand strategy, corporate identity, and packaging that makes your brand unforgettable.',
    deliverables: [
      'Brand Strategy',
      'Visual Identity & Logos',
      'Corporate Guidelines',
      'Packaging Design',
    ],
  },
  {
    index: '02 /',
    title: 'Website & Technology',
    description:
      'Business websites, e-commerce, SaaS platforms, ERP/CRM systems built for scale.',
    deliverables: [
      'Custom Business Websites',
      'E-commerce Platforms',
      'SaaS & Web Applications',
      'ERP / CRM Systems',
    ],
  },
  {
    index: '03 /',
    title: 'Marketing & Growth',
    description:
      'Social media, performance marketing, SEO, content strategy, and lead generation.',
    deliverables: [
      'Social Media Management',
      'Performance Marketing',
      'SEO & Content Strategy',
      'Lead Generation Systems',
    ],
  },
  {
    index: '04 /',
    title: 'Media & Production',
    description:
      'Video production, commercial shoots, product photography, and campaign media.',
    deliverables: [
      'Commercial Video Shoots',
      'Product Photography',
      'Brand Films',
      'Campaign Media Assets',
    ],
  },
];

const ENGAGEMENT_MODELS = [
  {
    index: '01 /',
    title: 'Project-Based Builds',
    description:
      'Clear scope and fixed milestones for websites, rebrands, and software launches.',
  },
  {
    index: '02 /',
    title: 'Growth Retainers',
    description:
      'Ongoing marketing, SEO, content, and media production to compound results.',
  },
  {
    index: '03 /',
    title: 'Dedicated Tech & Creative',
    description: 'Full-stack design and engineering support for growing teams.',
  },
];

export function ServicesPage() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <main className="flex-1">
      {/* 2. PAGE HERO (LIGHT, 1PX BOTTOM BORDER) */}
      <section className="w-full bg-surface pt-section-lg pb-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section-md">
          <div className="flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                WHAT WE DO
              </span>
            </div>

            <MaskedHeadline
              as="h1"
              className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-4xl"
            >
              End-to-End Business Solutions.
            </MaskedHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end pt-gutter-md">
            <div className="md:col-span-6" />
            <div className="md:col-span-6 md:text-right flex md:justify-end">
              <p className="font-body text-body-lg text-on-surface-muted max-w-lg text-pretty">
                From brand identity to technology infrastructure to marketing — everything your
                business needs to grow under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>
      <HairlineDivider />

      {/* 3. DETAILED SERVICE BREAKDOWN (LIGHT — 4 FULL-WIDTH EDITORIAL ROWS) */}
      <section id="services-breakdown" className="w-full bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
          <ul onMouseLeave={() => setHoveredService(null)}>
            {SERVICES_BREAKDOWN.map((service, idx) => {
              const isDimmed = hoveredService !== null && hoveredService !== idx;
              return (
                <li
                  key={service.index}
                  onMouseEnter={() => setHoveredService(idx)}
                  className={`group transition-opacity duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isDimmed ? 'md:opacity-45' : 'md:opacity-100'
                  }`}
                >
                  <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                    <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                      <span className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-on-surface-muted tabular-nums transition-colors duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-accent">
                        <span>{service.index}</span>
                        <span
                          className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0 opacity-0 scale-75 transition-all duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                        <MaskedHeadline
                          as="h2"
                          className="font-display text-display-lg-mobile md:text-display-lg text-on-surface"
                        >
                          {service.title}
                        </MaskedHeadline>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
                      <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                        {service.description}
                      </p>

                      <div>
                        <HairlineDivider />
                        <div className="pt-gutter-lg">
                          <span className="block font-mono text-mono-sm uppercase text-on-surface-muted mb-gutter-md">
                            DELIVERABLES
                          </span>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl gap-y-gutter-sm">
                            {service.deliverables.map((deliverable) => (
                              <li
                                key={deliverable}
                                className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface"
                              >
                                <span
                                  className="inline-block w-1.5 h-1.5 bg-accent shrink-0 rounded-none"
                                  aria-hidden="true"
                                />
                                <span>{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <HairlineDivider />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. ENGAGEMENT BAND (HIGH-CONTRAST MATTE BLACK #111111) */}
      <section
        id="engagement"
        className="w-full bg-surface-dark text-on-surface-dark py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section-md">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-block w-2 h-2 bg-accent rounded-none shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase text-on-surface-dark-muted">
                ENGAGEMENT MODELS
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance max-w-3xl"
            >
              One partner from strategy to scale.
            </MaskedHeadline>
          </div>

          <div className="flex flex-col">
            <HairlineDivider dark />
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-dark items-stretch">
              {ENGAGEMENT_MODELS.map((model, idx) => {
                const paddingClass =
                  idx === 0
                    ? 'md:pr-gutter-xl'
                    : idx === 1
                      ? 'md:px-gutter-xl'
                      : 'md:pl-gutter-xl';
                return (
                  <div
                    key={model.index}
                    className={`py-gutter-xl ${paddingClass} flex flex-col gap-gutter-md`}
                  >
                    <span className="font-mono text-mono-md text-accent tabular-nums">
                      {model.index}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface-dark">
                      {model.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-dark-muted text-pretty">
                      {model.description}
                    </p>
                  </div>
                );
              })}
            </div>
            <HairlineDivider dark />
          </div>
        </div>
      </section>
    </main>
  );
}
