import {
  Instrument_Sans,
  Noto_Sans_Bengali,
  Plus_Jakarta_Sans,
} from 'next/font/google';

export const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
  preload: true,
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
  preload: true,
});

export const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
  display: 'swap',
  preload: true,
});

export const fontVariables = `${instrumentSans.variable} ${plusJakartaSans.variable} ${notoSansBengali.variable}`;
