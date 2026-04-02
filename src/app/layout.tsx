import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Dental Group Panama — Clínica Dental Premium en Panamá',
  description: 'Dental Group Panama ofrece atención dental profesional y personalizada en Panamá. Ortodoncia, implantes, diseño de sonrisa y más con tecnología moderna.',
  openGraph: {
    title: 'Dental Group Panama — Clínica Dental Premium',
    description: 'Atención dental profesional y personalizada en Panamá con tecnología moderna.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        {children}
</body>
    </html>
  );
}