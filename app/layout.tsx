import "@/app/globals.css";
import { Inter } from 'next/font/google';
import { Footer } from "@/components/Footer";
import type { Metadata } from 'next'; // Added this import

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Andari | Minimalist Software Studio',
  description: 'Architecting the essential.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${sans.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-[#FBFBFB] antialiased">
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}