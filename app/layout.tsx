import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ReactNode } from 'react';
import Header from '@/components/Header/Header';
import AuthProvider from '@/components/AuthProvider/AuthProvider';
import TanstackProvider from '@/components/TanstackProvider/TanstackProvider';
import { Toaster } from 'react-hot-toast';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Psychologists Services',
  description: 'Find a psychologist and book a personal appointment online.',
};

interface Props {
  children: ReactNode;
  modal: ReactNode;
}

export default function RootLayout({ children, modal }: Props) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <TanstackProvider>
          <AuthProvider>
            <Header />
            {children}
            {modal}
            <Toaster position="top-right" />
          </AuthProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}
