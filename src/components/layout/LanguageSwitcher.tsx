'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LOCALE_COOKIE, type Locale } from '@/i18n/config';
import { cn } from '@/lib/cn';

interface LanguageSwitcherProps {
  currentLocale: Locale;
  ariaLabel: string;
}

const LOCALE_OPTIONS: readonly { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'বাংলা' },
];

export function LanguageSwitcher({
  currentLocale,
  ariaLabel,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleLocaleChange(nextLocale: Locale) {
    if (nextLocale === currentLocale) return;

    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;

    const segments = pathname.split('/');
    if (segments[1] === 'en' || segments[1] === 'bn') {
      segments[1] = nextLocale;
    } else {
      segments.splice(1, 0, nextLocale);
    }

    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    const nextPath = `${segments.join('/') || `/${nextLocale}`}${hash}`;
    router.push(nextPath, { scroll: false });
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex shrink-0 items-center rounded-full border border-light-outline-variant bg-light-surface-container p-1"
    >
      {LOCALE_OPTIONS.map(({ code, label }) => {
        const isActive = currentLocale === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            onClick={() => handleLocaleChange(code)}
            className={cn(
              'min-h-8 cursor-pointer rounded-full px-3 sm:px-gutter-md py-1 font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
              isActive
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface',
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
