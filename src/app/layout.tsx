import type { Metadata } from 'next';
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/Toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Rajat Purnanand Potdar | Java Backend & Full-Stack Developer',
    template: '%s | Rajat Purnanand Potdar',
  },
  description:
    'Official portfolio of Rajat Purnanand Potdar — Final-Year Student at MIT (Maharashtra Institute of Technology, Chhatrapati Sambhajinagar), Java Backend Specialist, and Full-Stack Developer.',
  keywords: [
    'Rajat Potdar',
    'Rajat Purnanand Potdar',
    'Java Developer',
    'Spring Boot',
    'Backend Engineer',
    'Full Stack Developer',
    'MIT Aurangabad',
    'MIT Chhatrapati Sambhajinagar',
    'Microservices',
    'PostgreSQL',
    'Docker',
  ],
  authors: [{ name: 'Rajat Purnanand Potdar' }],
  creator: 'Rajat Purnanand Potdar',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Rajat Purnanand Potdar | Java Backend & Full-Stack Developer',
    description:
      'Final-Year Student at MIT Chhatrapati Sambhajinagar specializing in high-performance Java backend services, Spring Boot microservices, and modern web applications.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Rajat Potdar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rajat Purnanand Potdar | Java Developer',
    description: 'Final-Year Student at MIT, Java Backend & Full-Stack Developer.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased min-h-screen selection:bg-emerald-500 selection:text-white`}
      >
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
