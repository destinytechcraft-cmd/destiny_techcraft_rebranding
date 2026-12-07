import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { StudioMatrixGraphic } from '../components/ArchitecturalGraphics';
import {
  ARCHITECTURAL_EASE,
  HairlineDivider,
  MaskedHeadline,
} from '../components/MotionPrimitives';
import { PageRoute } from '../types/navigation';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PRINCIPLES = [
  {
    index: '01 /',
    title: 'End-to-End Ownership',
    description: 'One unified team from initial strategy to live launch and ongoing growth.',
  },
  {
    index: '02 /',
    title: 'Business-First Strategy',
    description: 'Every design and engineering decision is tied to real business outcomes.',
  },
  {
    index: '03 /',
    title: 'Design + Technology Integration',
    description: 'Brand identity and software architecture built together, never in silos.',
  },
  {
    index: '04 /',
    title: 'Growth-Driven Execution',
    description: 'Launch is just the starting line; we build systems designed to convert and scale.',
  },
  {
    index: '05 /',
    title: 'Scalable Digital Infrastructure',
    description: 'Clean, dependable foundations that grow with your organization.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const statsRef = useRef<HTMLDivElement | null>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const [foundedYear, setFoundedYear] = useState<number>(2023);
  const [disciplineEnd, setDisciplineEnd] = useState<number>(4);

  useEffect(() => {
    if (!isStatsInView || shouldReduceMotion) {
      setFoundedYear(2023);
      setDisciplineEnd(4);
      return;
    }

    const yearControls = animate(2000, 2023, {
      duration: 0.9,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => setFoundedYear(Math.round(latest)),
    });

    const disciplineControls = animate(1, 4, {
      duration: 0.9,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => setDisciplineEnd(Math.round(latest)),
    });

    return () => {
      yearControls.stop();
      disciplineControls.stop();
    };
  }, [isStatsInView, shouldReduceMotion]);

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
                ABOUT THE STUDIO
              </span>
            </div>

            <MaskedHeadline
              as="h1"
              className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-5xl"
            >
              Design, technology, marketing, and intelligence under one roof.
            </MaskedHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end pt-gutter-md">
            <div className="md:col-span-6" />
            <div className="md:col-span-6 md:text-right flex md:justify-end">
              <p className="font-body text-body-lg text-on-surface-muted max-w-lg text-pretty">
                Destiny TechCraft is a multi-disciplinary creative and tech studio partnering with
                startups, enterprises, and institutions across India and worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>
      <HairlineDivider />

      {/* 3. STUDIO PHILOSOPHY (LIGHT — 12-COLUMN EDITORIAL SPLIT) */}
      <section id="philosophy" className="w-full bg-surface py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-section-md items-start">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                WHO WE ARE
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              We don’t just build — we strategize, design, develop, and grow.
            </MaskedHeadline>
            <StudioMatrixGraphic />
          </div>

          {/* Right Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-section-md">
            <div className="flex flex-col gap-gutter-lg max-w-prose">
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                Most growing organizations get slowed down by fragmented handoffs between separate
                branding studios, software vendors, and marketing agencies. When strategy, design,
                and engineering live in different silos, momentum is lost in translation.
              </p>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                Destiny TechCraft operates as a single, goal-oriented partner from zero to one and
                beyond. We align brand positioning, digital infrastructure, and growth execution
                into one cohesive system built to perform.
              </p>
            </div>

            {/* 3-Column Horizontal Stat/Fact Row */}
            <div ref={statsRef} className="flex flex-col">
              <HairlineDivider />
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline">
                <div className="py-gutter-lg sm:pr-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface tabular-nums">
                    {foundedYear}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    Founded
                  </span>
                </div>
                <div className="py-gutter-lg sm:px-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface tabular-nums">
                    01–0{disciplineEnd}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    Core Disciplines
                  </span>
                </div>
                <div className="py-gutter-lg sm:pl-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                    India &amp; Global
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                    Dual Studio Presence
                  </span>
                </div>
              </div>
              <HairlineDivider />
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE PRINCIPLES (HIGH-CONTRAST MATTE BLACK #111111 BAND) */}
      <section
        id="principles"
        className="w-full bg-surface-dark text-on-surface-dark py-section-xl"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-section-md items-start">
          {/* Left Side */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-block w-2 h-2 bg-accent rounded-none shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase text-on-surface-dark-muted">
                CORE PRINCIPLES
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance"
            >
              How we think and work.
            </MaskedHeadline>
          </div>

          {/* Right Side: 1px #2A2A28 Divided Vertical List of 5 Principles */}
          <div className="lg:col-span-7">
            <HairlineDivider dark />
            <ul>
              {PRINCIPLES.map((principle) => (
                <li key={principle.index}>
                  <div className="py-gutter-xl grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-baseline">
                    <span className="sm:col-span-2 font-mono text-mono-md text-accent tabular-nums">
                      {principle.index}
                    </span>
                    <div className="sm:col-span-10 flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-title-lg text-on-surface-dark">
                        {principle.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-dark-muted text-pretty">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                  <HairlineDivider dark />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. SECTORS & REACH (WARM ARCHITECTURAL STONE #EAE8E1) */}
      <section className="w-full bg-surface-stone py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                SECTORS &amp; REACH
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              Built for ambitious teams.
            </MaskedHeadline>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-xl">
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              From film festivals and founder communities to security firms, retail brands, and
              institutions — we craft growth for teams ready to level up.
            </p>

            <a
              href="/process"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('process');
              }}
              className="group inline-flex items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-accent hover:border-accent"
            >
              <span className="font-label text-label-lg">Explore Our Process</span>
              <span
                className="font-label text-label-lg inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
