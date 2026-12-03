import { Suspense } from 'react';
import Link from 'next/link';
import { apiGetAll } from '@/lib/api';
import CarteLieuxClient from '@/components/CarteLieuxClient';
import { lang } from 'next/root-params';

async function Carte() {
  const tous = await apiGetAll('/lieux/');
  const lieux = tous.filter(
    (lieu) => lieu.latitude !== null && lieu.longitude !== null
  );
  const langue = await lang();

  return (
    <>
      <p className="mt-2 text-[#4F5A54]">
        {lieux.length} lieu(x) sur la carte. Clique sur un point pour voir la fiche.
      </p>
      <div className="mt-6 h-[560px] overflow-hidden rounded-xl border border-[#E5DCC8]">
        <CarteLieuxClient lieux={lieux} />
      </div>
    </>
  );
}

export default function CartePage() {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">← Accueil</Link>
        <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">Carte du Togo</h1>
        <Suspense fallback={<p className="mt-6">Chargement…</p>}>
          <Carte />
        </Suspense>
      </section>
    </main>
  );
}