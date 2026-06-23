import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Task Board | Auth.js',
  description: 'Task manager with Auth.js session protection',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
