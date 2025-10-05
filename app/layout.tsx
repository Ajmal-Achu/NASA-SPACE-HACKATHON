import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HABINETICS | NASA Space Apps Challenge 2025',
  description: 'AI-Powered Space Habitat Design Simulator - Design, validate, and simulate complete space habitats for Moon, Mars, and Orbital missions.',
  keywords: 'NASA, Space Apps, Habitat Design, AI, Space Exploration, Mars, Moon',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="cosmic-bg min-h-screen">
        {children}
      </body>
    </html>
  );
}
