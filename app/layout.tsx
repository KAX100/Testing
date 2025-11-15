import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dark Neon AI SaaS - Next-Gen AI Platform',
  description: 'Experience the future of AI with our cutting-edge Dark Neon platform. Chat, create, and collaborate with advanced AI tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
