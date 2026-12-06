import { Suspense } from 'react';
import Link from '@/components/LienLocal';
import { apiGet } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import Etiquette from '@/components/Etiquette';
import { alternatesCourants } from '@/lib/seo';


async function Points() {
  const t = await getDictionary();
  const data = await apiGet('/points-entree/');

  if (data.results.length === 0) {
    return <p className="mt-6 text-[#4F5A54]">{t.arrivee.aucun}</p>;
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.results.map((p) => (
        <Link
          key={p.id}
          href={`/arrivee/${p.slug}`}
          className="rounded-xl border border-[#E5DCC8] bg-white p-6 hover:border-[#0F3D2E]"
        >
          <Etiquette>{t.typesEntree[p.type] ?? p.type_label}</Etiquette>
          <h2 className="mt-3 text-xl font-semibold text-[#0F3D2E]">{p.nom}</h2>
          <p className="mt-2 text-sm text-[#4F5A54]">{t.arrivee.voirGuide}</p>
        </Link>
      ))}
    </div>
  );
}

export async function generateMetadata() {
  const t = await getDictionary();
  return { title: t.arrivee.titre, alternates: await alternatesCourants('/arrivee') };
}

export default async function ArriveePage() {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{t.arrivee.titre}</h1>
        <p className="mt-2 text-[#4F5A54]">{t.arrivee.intro}</p>
        <Suspense fallback={<p className="mt-6">{t.arrivee.chargement}</p>}>
          <Points />
        </Suspense>
      </section>
    </main>
  );
}