import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { lang } from 'next/root-params';
import { getDictionary } from '@/lib/dictionnaires';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata() {
  const t = await getDictionary();

  return {
    title: { default: 'Togo Vibe', template: '%s | Togo Vibe' },
    description: t.meta.description,
  };
}
export async function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }];
}
export default async function RootLayout({ children }) {
  return (
    <html
      lang={await lang()}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
       className="min-h-full flex flex-col">{children}
       
       <Nav />
       <Footer />
       </body>
    </html>
  );
}
