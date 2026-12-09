'use client';

import { useEffect, useId, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { LANDING_NAV_ITEMS } from '@/data/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';

interface SiteHeaderProps {
  locale: Locale;
  header: Dictionary['header'];
  a11y: Dictionary['a11y'];
}

export function SiteHeader({ locale, header, a11y }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavId = useId();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setMobileMenuOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleBreakpoint);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
      <Container className="flex items-center justify-between gap-gutter-sm sm:gap-gutter-md py-gutter-md">
        <a
          href="#main-content"
          className="flex min-w-0 flex-col rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
        >
          <span className="truncate font-headline text-title-lg sm:text-headline-md leading-tight text-light-on-surface">
            {header.brandName}
          </span>
          <span className="truncate font-label text-label-md text-light-on-surface-variant">
            {header.brandSub}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label={a11y.primaryNav} className="hidden lg:flex items-center gap-gutter-xl">
          {LANDING_NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className={cn(
                'nav-underline font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm',
                item.isAccent
                  ? 'text-light-primary'
                  : 'text-light-on-surface hover:text-light-primary',
              )}
            >
              {header.nav[item.key]}
            </a>
          ))}
        </nav>

        {/* Language Switcher + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-gutter-sm">
          <LanguageSwitcher
            currentLocale={locale}
            ariaLabel={a11y.languageSelection}
          />

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileNavId}
            aria-label={mobileMenuOpen ? a11y.closeMenu : a11y.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={buttonClasses('icon', 'lg:hidden')}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <nav
          id={mobileNavId}
          aria-label={a11y.mobileNav}
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low"
        >
          <Container className="py-gutter-md">
            <div className="flex flex-col divide-y divide-light-outline-variant/60">
              {LANDING_NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex min-h-11 items-center py-gutter-sm font-title text-title-md transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
                    item.isAccent
                      ? 'text-light-primary'
                      : 'text-light-on-surface hover:text-light-primary',
                  )}
                >
                  {header.nav[item.key]}
                </a>
              ))}
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
