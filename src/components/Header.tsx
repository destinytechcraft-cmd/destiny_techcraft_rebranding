import { useEffect, useState } from 'react';
import { PageRoute, ROUTES } from '../types/navigation';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="w-full bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-lg">
        {/* Left: Wordmark */}
        <a
          href="/"
          aria-label="Destiny TechCraft Home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center shrink-0 group"
        >
          <svg
            id="a"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="145.06 121 912 57"
            className="h-3.5 sm:h-4 md:h-[18px] lg:h-[22px] w-auto max-w-[165px] sm:max-w-[200px] md:max-w-none object-contain"
          >
            <g>
              <path
                d="M145.06,177v-56h27c17.97,0,29.34,10.45,29.34,28s-11.37,28-29.34,28h-27ZM157.06,132v34h14.71c11.56,0,16.24-3.31,16.24-17s-4.68-17-16.24-17h-14.71Z"
                fill="#111111"
              />
              <path
                d="M205.06,177v-56h48v11h-36v11h34v12h-34v11h36v11h-48Z"
                fill="#111111"
              />
              <path
                d="M255.06,158.5v-.5h13v1.49c0,5.12,2.6,7.18,14.01,7.18,10.07,0,12.41-1.49,12.41-5.2,0-3.38-1.93-4.62-7.72-5.61l-15.77-2.23c-10.07-1.57-16.02-6.52-16.02-15.51,0-8.33,6.88-17.08,25.75-17.08,17.28,0,25.33,7.84,25.33,19.47v.5h-13v-1.16c0-5.28-2.77-7.51-13.96-7.51-9.08,0-11.85,1.73-11.85,5.28,0,3.22,1.85,4.37,6.56,5.2l15.81,2.48c12.61,1.98,17.15,8,17.15,15.6,0,9-7.15,17.08-25.05,17.08s-26.65-6.6-26.65-19.47Z"
                fill="#111111"
              />
              <path
                d="M329.06,177v-45h-20v-11h54v11h-21v45h-13Z"
                fill="#111111"
              />
              <path d="M365.06,177v-56h13v56h-13Z" fill="#111111" />
              <path
                d="M383.06,177v-56h13.55l20.32,26.3,7.79,11.7h.93l-.59-11.2v-26.8h13v56h-12.88l-21.41-26.55-7.37-10.45h-.87l.52,10.2v26.8h-13Z"
                fill="#111111"
              />
              <path
                d="M463.06,177v-18.4l-24.92-37.6h15.52l10.74,16.45,4.7,7.55h.92l4.7-7.55,10.74-16.45h16.59l-26,37.53v18.47h-13Z"
                fill="#111111"
              />
              <path
                d="M543.06,177v-45h-20v-11h54v11h-21v45h-13Z"
                fill="#111111"
              />
              <path
                d="M579.06,177v-56h48v11h-35v11h34v12h-34v11h35v11h-48Z"
                fill="#111111"
              />
              <path
                d="M630.38,149.5c0-16.79,11.49-27.72,30.01-27.72,17.44,0,28.67,8.36,28.67,22.02v1.21h-14v-1.21c0-7.07-4.19-10.45-14.42-10.45-12.32,0-16.93,4.18-16.93,16.15s4.61,16.15,16.93,16.15c10.23,0,14.42-3.38,14.42-10.45v-1.21h14v1.21c0,13.66-11.15,22.02-28.67,22.02-18.53,0-30.01-10.93-30.01-27.72Z"
                fill="#111111"
              />
              <path
                d="M692.06,178v-57h13v22h29v-22h13v57h-13v-23h-29v23h-13Z"
                fill="#111111"
              />
              <path
                d="M751.38,149.5c0-16.79,11.49-27.72,30.01-27.72,17.44,0,28.67,8.36,28.67,22.02v1.21h-14v-1.21c0-7.07-4.19-10.45-14.42-10.45-12.32,0-16.93,4.18-16.93,16.15s4.61,16.15,16.93,16.15c10.23,0,14.42-3.38,14.42-10.45v-1.21h14v1.21c0,13.66-11.15,22.02-28.67,22.02-18.53,0-30.01-10.93-30.01-27.72Z"
                fill="#111111"
              />
              <path
                d="M813.06,177v-56h31.95c14.25,0,22.37,6.1,22.37,16.8,0,9.11-5.44,14.54-16.32,15.55v.67c5.18,1.34,7.17,4.01,9.33,7.94l8.38,15.05h-14.88l-7.97-14.32c-2.34-4.28-4.51-5.68-11.27-5.68h-8.58v20h-13ZM826.06,147h18.35c5.95,0,8.63-1.68,8.63-7.54,0-5.53-2.68-7.46-8.63-7.46h-18.35v15Z"
                fill="#111111"
              />
              <path
                d="M866.47,177l24.49-56h17.89l24.66,56h-14.95l-5.11-12h-27.16l-5.19,12h-14.62ZM890.66,154h18.4l-5.29-12.26-3.44-8.74h-.92l-3.44,8.74-5.29,12.26Z"
                fill="#111111"
              />
              <path
                d="M935.06,177v-56h47v11h-35l1,13h33v11h-33v21h-13Z"
                fill="#111111"
              />
              <path
                d="M1005.06,177v-45h-21v-11h54v11h-20v45h-13Z"
                fill="#111111"
              />
              <path d="M1041.06,178v-15h16v15h-16Z" fill="#D9531E" />
            </g>
          </svg>
        </a>

        {/* Center: 5 Clean Text Links */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-gutter-xl">
            {ROUTES.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    className={
                      isActive
                        ? 'font-label text-label-lg text-on-surface border-b-2 border-accent pb-gutter-xs'
                        : 'font-label text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change'
                    }
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Region Switcher + Underlined CTA + Mobile MENU */}
        <div className="flex items-center gap-gutter-xl shrink-0">
          <div
            className="hidden md:flex items-center gap-gutter-xs font-mono text-mono-sm"
            aria-label="Region switcher"
          >
            <span className="text-on-surface underline decoration-accent underline-offset-4">India</span>
            <span className="text-on-surface-muted">/</span>
            <a
              href="https://destinytechcraft.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change"
            >
              <span>Global ↗</span>
            </a>
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex group items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-accent hover:border-accent"
          >
            <span className="font-label text-label-lg">Start Your Project</span>
            <span
              className="font-label text-label-lg transition-transform duration-link-nudge ease-link-nudge group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden font-mono text-mono-sm uppercase text-on-surface border border-outline px-gutter-md py-gutter-sm rounded-none hover:border-accent hover:text-accent transition-colors duration-state-change ease-state-change"
          >
            <span>{mobileMenuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      <div
        id="mobile-menu"
        className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-surface border-t border-outline`}
      >
        <div className="px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col border-t border-b border-outline divide-y divide-outline">
              {ROUTES.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <a
                      href={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.route);
                      }}
                      className={
                        isActive
                          ? 'flex items-center gap-gutter-sm py-gutter-md font-label text-label-lg text-on-surface'
                          : 'block py-gutter-md font-label text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change'
                      }
                    >
                      {isActive && (
                        <span
                          className="inline-block w-1.5 h-1.5 bg-accent rounded-none shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
            <div
              className="flex items-center gap-gutter-xs font-mono text-mono-sm"
              aria-label="Mobile region switcher"
            >
              <span className="text-on-surface underline decoration-accent underline-offset-4">India</span>
              <span className="text-on-surface-muted">/</span>
              <a
                href="https://destinytechcraft.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
              >
                <span>Global ↗</span>
              </a>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="group inline-flex items-center gap-gutter-xs text-on-surface border-b border-on-surface pb-gutter-xs rounded-none transition-colors duration-state-change ease-state-change hover:text-accent hover:border-accent"
            >
              <span className="font-label text-label-lg">Start Your Project</span>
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
    </header>
  );
}
