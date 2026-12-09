import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { fontVariables } from '@/app/fonts';
import '@/app/globals.css';
import { DemoNoticeBar } from '@/components/layout/DemoNoticeBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { isValidLocale, LOCALES } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#F7F5EF',
  width: 'device-width',
  initialScale: 1,
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  const dict = await getDictionary(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ward12-community-demo.org';

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        bn: '/bn',
        'x-default': '/en',
      },
    },
    openGraph: {
      type: 'website',
      locale: dict.meta.ogLocale,
      alternateLocale: locale === 'en' ? ['bn_BD'] : ['en_US'],
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: `${dict.header.brandName} · ${dict.header.brandSub}`,
      images: [
        {
          url: '/images/nusrat-portrait.jpg',
          width: 864,
          height: 1152,
          alt: dict.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: ['/images/nusrat-portrait.jpg'],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body className="bg-light-surface font-body text-light-on-surface antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
        <SkipLink label={dict.a11y.skipToContent} />
        <div className="flex min-h-dvh flex-col overflow-x-clip">
          <DemoNoticeBar
            demoNotice={dict.banner.demoNotice}
            tagline={dict.banner.tagline}
          />
          <SiteHeader
            locale={locale}
            header={dict.header}
            a11y={dict.a11y}
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter footer={dict.footer} />
        </div>
      </body>
    </html>
  );
}
