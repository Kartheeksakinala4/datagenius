import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'DataGenius — Professional Data Recovery Tools & Accessories',
  description: 'DataGenius manufactures professional data recovery tools for CCTV/DVR, SSD/NVMe, and IoT devices. Trusted by recovery labs and forensic investigators worldwide.',
  keywords: 'CCTV data recovery, SSD recovery tool, IoT data recovery, USB to SATA adapter, ROM programmer, data recovery hardware, DVR recovery software',
  openGraph: {
    title: 'DataGenius — Professional Data Recovery Tools',
    description: 'CCTV, SSD & IoT data recovery tools for professionals. Accessories: USB to SATA, ROM Programmer.',
    url: 'https://datagenius.in',
    siteName: 'DataGenius',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
