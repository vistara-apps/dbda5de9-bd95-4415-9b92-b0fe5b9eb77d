import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GoalJar - Visualize Your Savings Goals',
  description: 'Visualize, gamify, and conquer your savings goals with virtual jars.',
  openGraph: {
    title: 'GoalJar - Visualize Your Savings Goals',
    description: 'Visualize, gamify, and conquer your savings goals with virtual jars.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
