import { Suspense } from 'react';
import Link from 'next/link';
import { apiGet } from '@/lib/api';

async function ListeLieux() {
  const data = await apiGet('/lieux/');

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.results.map((lieu) => (
        <Link
          key={lieu.id}
          href={`/lieux/${lieu.slug}`}
          className="rounded-xl border border-[#E5DCC8] bg-white p-5 hover:border-[#0F3D2E]"
        >
          <span className="rounded-full bg-[#F3E7C4] px-3 py-1 text-xs font-semibold text-[#5B4300]">
            {lieu.categorie_label}
          </span>
          <h2 className="mt-3 text-xl font-semibold text-[#0F3D2E]">{lieu.nom}</h2>
          <p className="mt-1 text-sm text-[#4F5A54]">Région {lieu.region_nom}</p>
        </Link>
      ))}
    </div>
  );
}

export default function LieuxPage() {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">← Accueil</Link>
        <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">Les lieux</h1>
        <Suspense fallback={<p className="mt-6">Chargement des lieux…</p>}>
          <ListeLieux />
        </Suspense>
      </section>
    </main>
  );
}