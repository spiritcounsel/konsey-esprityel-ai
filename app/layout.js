import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';

export const metadata = {
  title: 'Konsey Espirityèl',
  description: 'A quiet place to pray, in Kreyòl, English, French and Spanish.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' }
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#050403' };
const signIn = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>{signIn ? <ClerkProvider>{children}</ClerkProvider> : children}</body></html>;
}
