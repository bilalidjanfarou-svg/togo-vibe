import { Suspense } from 'react';
import { lang } from 'next/root-params';
import Link from '@/components/LienLocal';
import SelecteurLangue from '@/components/SelecteurLangue';
import { getDictionary } from '@/lib/dictionnaires';

export default async function Nav() {
  const t = await getDictionary();
  const langue = await lang();

  const liens = [
    ['/', t.nav.accueil],
    ['/carte', t.nav.carte],
    ['/lieux', t.nav.lieux],
    ['/pratiques', t.nav.pratiques],
    ['/fetes-et-langues', t.nav.fetes],
    ['/arrivee', t.nav.arrivee],
  ];

  return (
    <header className="border-b border-[#E5DCC8] bg-[#FBF6EC]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0F3D2E]"
      >
        {t.commun.passerAuContenu}
      </a>
      <nav
        aria-label={t.commun.menu}
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"
      >
        <Link href="/" className="text-xl font-bold text-[#0F3D2E]">
          Togo Vibe
        </Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-[#1D2B24]">
          {liens.map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
        <Suspense fallback={null}>
          <SelecteurLangue langue={langue} />
        </Suspense>
      </nav>
    </header>
  );
}