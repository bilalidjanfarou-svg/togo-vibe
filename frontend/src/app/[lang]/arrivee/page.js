import { Suspense } from 'react';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import Etiquette from '@/components/Etiquette';

async function Points() {
  const data = await apiGet('/points-entree/');

  if (data.results.length === 0) {
    return <p className="mt-6 text-[#4F5A54]">Aucun point d’entrée pour l’instant.</p>;
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.results.map((p) => (
        <Link
          key={p.id}
          href={`/arrivee/${p.slug}`}
          className="rounded-xl border border-[#E5DCC8] bg-white p-6 hover:border-[#0F3D2E]"
        >
          <Etiquette>{p.type_label}</Etiquette>
          <h2 className="mt-3 text-xl font-semibold text-[#0F3D2E]">{p.nom}</h2>
          <p className="mt-2 text-sm text-[#4F5A54]">Voir mon guide de bienvenue →</p>
        </Link>
      ))}
    </div>
  );
}

export default function ArriveePage() {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">Bienvenue ! Où arrivez-vous ?</h1>
        <p className="mt-2 text-[#4F5A54]">
          Choisissez votre point d’entrée pour recevoir votre mini-guide.
        </p>
        <Suspense fallback={<p className="mt-6">Chargement…</p>}>
          <Points />
        </Suspense>
      </section>
    </main>
  );
}