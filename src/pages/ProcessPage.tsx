import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ProcessSchematicGraphic } from '../components/ArchitecturalGraphics';
import {
  ARCHITECTURAL_EASE,
  HairlineDivider,
  MaskedHeadline,
} from '../components/MotionPrimitives';
import { PageRoute } from '../types/navigation';

interface ProcessPageProps {
  onNavigate: (route: PageRoute) => void;
}

const WORKFLOW_PHASES = [
  {
    index: '01 /',
    title: 'Discover & Strategize',
    description:
      'We align on your business goals, audience, and technical requirements before touching design or code.',
    outputs: ['Scope Document', 'Strategy Roadmap'],
  },
  {
    index: '02 /',
    title: 'Design & Architecture',
    description:
      'We craft your brand system, user flows, and visual interfaces so every detail is validated early.',
    outputs: ['Brand System', 'UI/UX Prototypes'],
  },
  {
    index: '03 /',
    title: 'Build & Produce',
    description:
      'Our engineering and media teams bring the product to life with clean code, fast performance, and regular check-ins.',
    outputs: ['Live Staging Build', 'Campaign Assets'],
  },
  {
    index: '04 /',
    title: 'Launch & Scale',
    description:
      'We handle deployment, QA testing, and transition smoothly into ongoing marketing, SEO, and technical support.',
    outputs: ['Production Launch', 'Growth Plan'],
  },
];

const WORKING_STANDARDS = [
  {
    index: '01 /',
    title: 'Direct Collaboration',
    description:
      'You work directly with the founders and core builders—no layers of account managers.',
  },
  {
    index: '02 /',
    title: 'Weekly Milestones',
    description: 'Transparent progress updates every week so timelines stay predictable.',
  },
  {
    index: '03 /',
    title: 'One-Roof Accountability',
    description:
      'Brand, technology, and growth stay aligned under a single team from start to finish.',
  },
];

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const workflowRef = useRef<HTMLDivElement | null>(null);
  const phaseRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0.25);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      const container = workflowRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.55;
      const totalHeight = Math.max(rect.height, 1);
      const rawProgress = (viewportTrigger - rect.top) / totalHeight;
      const clampedProgress = Math.min(Math.max(rawProgress, 0.08), 1);
      setScrollProgress(clampedProgress);

      let closestIdx = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;
      phaseRefs.current.forEach((el, idx) => {
        if (!el) return;
        const itemRect = el.getBoundingClientRect();
        const itemCenter = itemRect.top + itemRect.height * 0.4;
        const distance = Math.abs(itemCenter - viewportTrigger);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestIdx = idx;
        }
      });
      setActivePhase(closestIdx);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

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
                HOW WE WORK
              </span>
            </div>

            <MaskedHeadline
              as="h1"
              className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-4xl"
            >
              From zero to one, without the chaos.
            </MaskedHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end pt-gutter-md">
            <div className="md:col-span-6">
              <ProcessSchematicGraphic />
            </div>
            <div className="md:col-span-6 md:text-right flex md:justify-end">
              <p className="font-body text-body-lg text-on-surface-muted max-w-lg text-pretty">
                A clear, structured process that brings strategy, design, engineering, and growth
                together — so you always know what’s next.
              </p>
            </div>
          </div>
        </div>
      </section>
      <HairlineDivider />

      {/* 3. FOUR-PHASE WORKFLOW (LIGHT — FULL-WIDTH EDITORIAL ROWS) */}
      <section id="workflow" className="w-full bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
          <div ref={workflowRef} className="relative pl-gutter-md lg:pl-gutter-lg">
            {/* Scroll-linked 2px vertical progress indicator along the left edge */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[2px] bg-outline"
            >
              <motion.div
                className="w-full h-full bg-accent origin-top"
                animate={{ scaleY: shouldReduceMotion ? 1 : scrollProgress }}
                transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
              />
            </div>

            <ul>
              {WORKFLOW_PHASES.map((phase, idx) => {
                const isActive = activePhase === idx;
                return (
                  <li
                    key={phase.index}
                    ref={(el) => {
                      phaseRefs.current[idx] = el;
                    }}
                    className="group"
                  >
                    <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                      <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                        <span
                          className={`font-mono text-mono-md tabular-nums transition-colors duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-accent ${
                            isActive ? 'text-accent' : 'text-on-surface-muted'
                          }`}
                        >
                          {phase.index}
                        </span>
                        <MaskedHeadline
                          as="h2"
                          className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
                        >
                          {phase.title}
                        </MaskedHeadline>
                      </div>

                      <div className="lg:col-span-5">
                        <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                          {phase.description}
                        </p>
                      </div>

                      <div className="lg:col-span-3 flex flex-col gap-gutter-sm lg:pl-gutter-lg">
                        <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                          KEY OUTPUT
                        </span>
                        <ul className="flex flex-col gap-gutter-xs">
                          {phase.outputs.map((output) => (
                            <li
                              key={output}
                              className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface"
                            >
                              <span
                                className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                                aria-hidden="true"
                              />
                              <span>{output}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <HairlineDivider />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. WORKING STANDARDS (HIGH-CONTRAST MATTE BLACK #111111 BAND) */}
      <section className="w-full bg-surface-dark text-on-surface-dark py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section-md">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-block w-2 h-2 bg-accent rounded-none shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase text-on-surface-dark-muted">
                WORKING STANDARDS
              </span>
            </div>
            <MaskedHeadline
              as="h2"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance max-w-3xl"
            >
              Built on clarity, not guesswork.
            </MaskedHeadline>
          </div>

          <div className="flex flex-col">
            <HairlineDivider dark />
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-dark items-stretch">
              {WORKING_STANDARDS.map((standard, idx) => {
                const paddingClass =
                  idx === 0
                    ? 'md:pr-gutter-xl'
                    : idx === 1
                      ? 'md:px-gutter-xl'
                      : 'md:pl-gutter-xl';
                return (
                  <div
                    key={standard.index}
                    className={`py-gutter-xl ${paddingClass} flex flex-col gap-gutter-md`}
                  >
                    <span className="font-mono text-mono-md text-accent tabular-nums">
                      {standard.index}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface-dark">
                      {standard.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-dark-muted text-pretty">
                      {standard.description}
                    </p>
                  </div>
                );
              })}
            </div>
            <HairlineDivider dark />
          </div>
        </div>
      </section>

      {/* 5. CLOSING CALLOUT (WARM ARCHITECTURAL STONE #EAE8E1) */}
      <section className="w-full bg-surface-stone py-section-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div className="md:col-span-6">
            <MaskedHeadline
              as="h2"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
            >
              Have a project in mind?
            </MaskedHeadline>
          </div>

          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-gutter-md">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="group inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary px-gutter-xl py-gutter-md border border-primary rounded-none transition-colors duration-state-change ease-state-change hover:bg-accent hover:border-accent hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="font-label text-label-lg">Start Your Project</span>
              <span
                className="font-label text-label-lg inline-block transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>

            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center justify-center bg-transparent text-on-surface px-gutter-xl py-gutter-md border border-on-surface rounded-none transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="font-label text-label-lg">Explore Services</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
