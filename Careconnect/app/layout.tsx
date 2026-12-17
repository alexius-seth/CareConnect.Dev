import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const aileron = localFont({
  src: [
    {
      path: './fonts/Aileron-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/Aileron-SemiBold.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/Aileron-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-aileron',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CareConnect — Hospital Unified Communications',
  description: '24/7 Hospital Unified Communications & Clinical Operations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={aileron.variable}>
      <body className="font-sans antialiased bg-[#F4F7F9] text-[#1E3A5F]">
        {children}
      </body>
    </html>
  );
}