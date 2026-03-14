import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Task App',
  description: 'Your AI-powered task management assistant',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
