import "@/app/globals.css";
import { Inter } from 'next/font/google';
import { Footer } from "@/components/Footer";

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${sans.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-[#FBFBFB] antialiased">
        {/* This 'children' will be your Portfolio or Trackr page.
            The Footer is outside the main content so it's always there.
        */}
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer />
      </body>
    </html>
  );
}