import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';

import { ThemeRegistry } from './ThemeRegistry';

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'Dice Game',
  description: 'Guess whether the next roll (1-100) is over or under your threshold.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
