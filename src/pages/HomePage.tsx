import { useState } from 'react';
import { HeroGridGraphic } from '../components/ArchitecturalGraphics';
import { HairlineDivider, MaskedHeadline } from '../components/MotionPrimitives';
import { PageRoute } from '../types/navigation';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const CAPABILITIES = [
  {
    index: '01 /',
    title: 'Branding & Identity',
    description:
      'Logo design, brand strategy, corporate identity, and packaging that makes your brand unforgettable.',
  },
  {
    index: '02 /',
    title: 'Website & Technology',
    description:
      'Business websites, e-commerce, SaaS platforms, ERP/CRM systems built for scale.',
  },
  {
    index: '03 /',
    title: 'Marketing & Growth',
    description:
      'Social media, performance marketing, SEO, content strategy, and lead generation.',
  },
  {
    index: '04 /',
    title: 'Media & Production',
    description:
      'Video production, commercial shoots, product photography, and campaign media.',
  },
];

const ADVANTAGES = [
  { index: '01', label: 'End-to-end service provider' },
  { index: '02', label: 'Business-first strategic approach' },
  { index: '03', label: 'Design + Technology integration' },
  { index: '04', label: 'Growth-driven execution' },
  { index: '05', label: 'Scalable digital infrastructure' },
];

const SECTORS = [
  { index: '01', label: 'Startups & SMEs' },
  { index: '02', label: 'Retail & E-commerce' },
  { index: '03', label: 'Political & Public Affairs' },
  { index: '04', label: 'Education' },
  { index: '05', label: 'Hospitality & Lifestyle' },
];

const TESTIMONIALS = [
  {
    quote:
      '“Destiny TechCraft transformed our brand from scratch. Revenue grew 3x in 8 months after their rebranding and digital marketing work.”',
    author: 'Rajesh Mehta',
    company: 'NexGen Retail',
  },
  {
    quote:
      '“Their unified approach to our web platform and admissions campaigns doubled our qualified student inquiries within a single quarter.”',
    author: 'Priya Sharma',
    company: 'EduVerse Academy',
  },
  {
    quote:
      '“Precision, speed, and strategic clarity. Destiny TechCraft built our public affairs portal and digital outreach from the ground up.”',
    author: 'Anil Gupta',
    company: 'PolitiConnect',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <main id="home" className="flex-1">
      {/* 2. HERO SECTION (HIGH-CONTRAST MATTE BLACK #111111) */}
      <section className="w-full bg-surface-dark text-on-surface-dark border-b border-outline-dark pt-section-lg pb-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm">
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-mono-sm uppercase text-on-surface-dark-muted">
                  CREATIVE &amp; TECH STUDIO
                </span>
              </div>

              <MaskedHeadline
                as="h1"
                className="font-display text-display-xl-mobile md:text-display-xl text-on-surface-dark text-balance max-w-5xl"
              >
                Building Brands. Engineering Growth. Crafting Digital Destinies.
              </MaskedHeadline>
            </div>

            <div className="hidden lg:flex lg:col-span-4 justify-end pointer-events-none">
              <HeroGridGraphic />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end pt-gutter-lg">
            <div className="md:col-span-6 flex flex-wrap items-center gap-gutter-md">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center bg-accent text-on-primary px-gutter-xl py-gutter-md border border-accent rounded-none transition-colors duration-state-change ease-state-change hover:bg-accent-hover hover:border-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="font-label text-label-lg">Start Your Project</span>
              </a>

              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center justify-center bg-transparent text-on-surface-dark px-gutter-xl py-gutter-md border border-on-surface-dark rounded-none transition-colors duration-state-change ease-state-change hover:bg-on-surface-dark hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface-dark"
              >
                <span className="font-label text-label-lg">Explore Services</span>
              </a>
            </div>

            <div className="md:col-span-6 md:text-right flex md:justify-end">
              <p className="font-body text-body-lg text-on-surface-dark-muted max-w-lg text-pretty">
                A multi-disciplinary studio for startups, enterprises and institutions — design,
                technology, marketing and intelligence under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (LIGHT — EDITORIAL LIST) */}
      <section id="services" className="w-full bg-surface py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end">
            <div className="md:col-span-7 flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                  CAPABILITIES
                </span>
              </div>
              <MaskedHeadline
                as="h2"
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
              >
                What We Do — End-to-End Business Solutions
              </MaskedHeadline>
            </div>
            <div className="md:col-span-5">
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                From brand identity to technology infrastructure to marketing — everything your
                business needs to grow.
              </p>
            </div>
          </div>

          <div>
            <HairlineDivider />
            <ul
              onMouseLeave={() => setHoveredService(null)}
              className="flex flex-col"
            >
              {CAPABILITIES.map((item, idx) => {
                const isDimmed = hoveredService !== null && hoveredService !== idx;
                return (
                  <li
                    key={item.index}
                    onMouseEnter={() => setHoveredService(idx)}
                    className={`group transition-opacity duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isDimmed ? 'md:opacity-45' : 'md:opacity-100'
                    }`}
                  >
                    <div className="py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-baseline">
                      <span className="md:col-span-2 inline-flex items-center gap-gutter-sm font-mono text-mono-md text-on-surface-muted tabular-nums transition-colors duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-accent">
                        <span>{item.index}</span>
                        <span
                          className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0 opacity-0 scale-75 transition-all duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100"
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="md:col-span-4 font-headline text-headline-md text-on-surface transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                        {item.title}
                      </h3>
                      <p className="md:col-span-6 font-body text-body-md text-on-surface-muted text-pretty">
                        {item.description}
                      </p>
                    </div>
                    <HairlineDivider />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. VALUE PROPOSITION (HIGH-CONTRAST MATTE BLACK #111111 BAND) */}
      <section
        id="why-choose"
        className="w-full bg-surface-dark text-on-surface-dark py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-section-md items-start">
          {/* Left Side */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-block w-2 h-2 bg-accent rounded-none shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase text-on-surface-dark-muted">
                THE STUDIO ADVANTAGE
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance"
            >
              Why Choose Destiny TechCraft?
            </MaskedHeadline>
            <p className="font-body text-body-lg text-on-surface-dark-muted max-w-md text-pretty">
              We don’t just build — we strategize, design, develop, and grow. One partner for your
              complete business transformation.
            </p>
          </div>

          {/* Right Side: 1px-divided vertical list of 5 points */}
          <div className="lg:col-span-7">
            <HairlineDivider dark />
            <ul>
              {ADVANTAGES.map((point) => (
                <li key={point.index}>
                  <div className="py-gutter-lg flex items-center justify-between gap-gutter-md">
                    <span className="font-headline text-title-lg text-on-surface-dark">
                      {point.label}
                    </span>
                    <span className="font-mono text-mono-sm text-accent tabular-nums">
                      {point.index}
                    </span>
                  </div>
                  <HairlineDivider dark />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. SECTORS (LIGHT #F6F5F1) */}
      <section id="sectors" className="w-full bg-surface py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                INDUSTRIES
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              Powering Growth Across Sectors
            </MaskedHeadline>
          </div>

          <div className="lg:col-span-7">
            <HairlineDivider />
            <ul>
              {SECTORS.map((sector) => (
                <li key={sector.index}>
                  <div className="py-gutter-md flex items-center justify-between">
                    <span className="font-headline text-title-lg text-on-surface">
                      {sector.label}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                      {sector.index}
                    </span>
                  </div>
                  <HairlineDivider />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <HairlineDivider />

      {/* 6. TESTIMONIALS BAND (WARM ARCHITECTURAL STONE #EAE8E1) */}
      <section id="testimonials" className="w-full bg-surface-stone py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                CLIENT PERSPECTIVES
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              Trusted by Notable Brands
            </MaskedHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="flex flex-col justify-between gap-gutter-lg h-full"
              >
                <p className="font-body text-body-md text-on-surface text-pretty">{item.quote}</p>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-lg text-on-surface">
                    {item.author}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-muted">
                    {item.company}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
