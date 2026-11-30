import { SITE_URL } from './site.mjs';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  title: 'EtoMe24h | Tu smo kad treba',
  description: 'EtoMe24h – rušenja, šut i odvoz, čišćenje, dvorišta, Brod & wash, selidbe i Marketing u Splitu i Dalmaciji.',
  openGraph: {
    title: 'EtoMe24h | Tu smo kad treba',
    description: 'EtoMe24h – rušenja, šut i odvoz, čišćenje, dvorišta, Brod & wash, selidbe i Marketing u Splitu i Dalmaciji.',
    type: 'website',
    url: SITE_URL,
    locale: 'hr_HR',
    siteName: 'EtoMe24h',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hr">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif', background: '#0b0b0b' }}>
        {children}
      </body>
    </html>
  );
}
