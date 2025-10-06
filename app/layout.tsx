import './globals.css';
import '@/styles/prose.css';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Youssef Aitelkob — ML & AI Engineer',
  description: 'Portfolio of Youssef Aitelkob, Machine-Learning & AI Engineer.',
  openGraph: {
    title: 'Youssef Aitelkob — ML & AI Engineer',
    description: 'Portfolio of Youssef Aitelkob, Machine-Learning & AI Engineer.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
