import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css'; 

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'THE CAPITAL GURU | Premium F&O Trading',
  description: 'Trade With Precision. Execute With Confidence. India\'s Premium F&O Trading Intelligence Platform.',
  openGraph: {
    images: [{url: 'https://i.ibb.co/vxz7vRHn/OG-IMAGE.png'}],
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} dark`}>
      <body className="bg-rich-black text-zinc-300 font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
