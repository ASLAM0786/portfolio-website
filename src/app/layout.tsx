import type { Metadata } from 'next';
import './globals.css';
import ThemeProvider from '@/components/layout/ThemeProvider';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Aansari — Staff Software Engineer',
    template: '%s | Aansari',
  },
  description:
    'Staff Software Engineer specialising in identity infrastructure and distributed systems at scale.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Aansari Portfolio',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    // suppressHydrationWarning is required for next-themes to apply the
    // correct class without a hydration mismatch (server renders neutral,
    // client reads localStorage preference).
    <html lang="en" suppressHydrationWarning>
      <body className="bg-surface-0 font-sans text-zinc-900 antialiased dark:text-zinc-100">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
