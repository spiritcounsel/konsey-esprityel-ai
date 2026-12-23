import './globals.css';

export const metadata = {
  title: 'Konsey Espirityèl',
  description: 'A quiet place to pray, in Kreyòl, English, French and Spanish.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' }
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#050403' };

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
