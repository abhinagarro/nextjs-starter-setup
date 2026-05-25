import type { Metadata } from 'next';

import './globals.scss';

import { ReactQueryProvider } from '@/shared/providers/ReactQueryProvider';

export const metadata: Metadata = {
  title: 'Sample Base App',
  description: 'Sample Base Next.js Architecture',
};

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: Props) {
  return (
    <html lang='en'>
      <body>
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}