
import "../globals.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { lang } from 'next/root-params';
import { getDictionary } from '@/lib/dictionnaires';
import { SITE_URL } from '@/lib/seo';


export async function generateMetadata() {
  const t = await getDictionary();

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: 'Togo Vibe', template: '%s | Togo Vibe' },
    description: t.meta.description,
    openGraph: { siteName: 'Togo Vibe', type: 'website' },
  };
}
export async function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }];
}
export default async function RootLayout({ children }) {
  return (
    <html
      lang={await lang()}
      lang={await lang()} className="h-full antialiased">
    
      <body
       className="min-h-full flex flex-col">{children}
       
       <Nav />
       <Footer />
       </body>
    </html>
  );
}
