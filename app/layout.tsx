import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TableTime | Reserve Your Perfect Dining Experience',
  description: 'Discover restaurants and reserve a table instantly with TableTime.',
  icons: {
    icon: '/icon.svg'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
