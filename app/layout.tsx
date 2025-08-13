import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Knewave } from 'next/font/google';
import "./globals.css";
import { CursorProvider } from "@/app/components/ui/Cursor";
import { Toaster } from "sonner";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

// Load optimized fonts with preconnect
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: 'swap',
  preload: true,
});

// Load Knewave font for hero section
const knewave = Knewave({
  weight: '400', // Knewave only has one weight
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-knewave',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Everland Fesztivál',
  description: 'A legjobb magyar zenei fesztivál',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Everland Fesztivál',
    description: 'A legjobb magyar zenei fesztivál',
    url: '/',
    siteName: 'Everland Fesztivál',
    locale: 'hu_HU',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Everland Fesztivál',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Everland Fesztivál',
    description: 'A legjobb magyar zenei fesztivál',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${knewave.variable} font-sans antialiased bg-background text-foreground`}>
        <CursorProvider>
          {/* Background elements */}
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-background via-background/80 to-background/50"></div>
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80"></div>
            {/* Decorative elements */}
            <div className="absolute top-1/4 -left-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl -rotate-12"></div>
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl rotate-12"></div>
          </div>

          <div className="relative min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          
          <Toaster />
        </CursorProvider>
      </body>
    </html>
  );
}
