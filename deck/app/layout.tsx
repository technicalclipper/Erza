import type {Metadata, Viewport} from 'next';
import {DM_Mono, Instrument_Sans, Instrument_Serif} from 'next/font/google';
import {NAME, TAGLINE} from '@/lib/brand';
import './globals.css';

const display = Instrument_Serif({variable: '--font-display', subsets: ['latin'], weight: '400', style: ['normal', 'italic']});
const sans = Instrument_Sans({variable: '--font-sans-body', subsets: ['latin']});
const mono = DM_Mono({variable: '--font-mono-body', subsets: ['latin'], weight: ['400', '500']});

export const metadata: Metadata = {
  title: `${NAME} · Pitch`,
  description: `${NAME}: on-device AI that reads every notification and decides how loud it should be. ${TAGLINE}`,
};

export const viewport: Viewport = {
  themeColor: '#0d0908',
  colorScheme: 'dark',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
