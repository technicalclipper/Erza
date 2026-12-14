import type {Metadata, Viewport} from 'next';
import {Inter, JetBrains_Mono} from 'next/font/google';
import {NAME, TAGLINE} from '@/lib/brand';
import './globals.css';

const inter = Inter({subsets: ['latin'], variable: '--font-sans', display: 'swap'});
const mono = JetBrains_Mono({subsets: ['latin'], variable: '--font-mono', display: 'swap'});

export const metadata: Metadata = {
  title: `${NAME} · Pitch deck`,
  description: `${NAME}: on-device AI that reads every notification and decides how loud it should be. ${TAGLINE}`,
};

export const viewport: Viewport = {
  themeColor: '#0B0B10',
  colorScheme: 'dark',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        {children}
        <noscript>
          <style>{'[data-r]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
