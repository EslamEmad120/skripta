import './globals.css'
import { PageTransition } from '@/components/page-transition'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata = {
  title: 'Skripta | We Build Brands That Matter',
  description: 'Skripta is a premium digital agency crafting modern brands, premium websites, and unforgettable visual experiences.',
  metadataBase: new URL('https://skripta.agency'),
  openGraph: {
    title: 'Skripta | We Build Brands That Matter',
    description: 'A premium digital agency focused on modern branding, creative production, and high-end web experiences.',
    type: 'website',
    url: 'https://skripta.agency',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Skripta agency branding'
      }
    ]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: new URL('../assets/icon-05.png', import.meta.url)
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-surface text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var themeKey = 'theme-preference';
                var stored = localStorage.getItem(themeKey);
                var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var next = stored || (systemDark ? 'dark' : 'light');
                document.documentElement.classList.remove('light','dark');
                document.documentElement.classList.add(next);
                document.documentElement.dataset.theme = next;
              } catch (e) {
                console.warn('Theme init failed:', e);
              }
            })();`
          }}
        />

        <ThemeProvider>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-hero-glow opacity-60 blur-3xl" />
            <Navbar />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
