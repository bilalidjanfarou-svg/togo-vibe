import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Togo Vibe',
  description: 'Explorez le paysage et la culture du Togo, lieu par lieu.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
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
