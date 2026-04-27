import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Emple | Study Groups',
  description: 'Collaborative study group platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
