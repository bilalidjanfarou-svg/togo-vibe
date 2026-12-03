import { Suspense } from 'react';
import { apiGetAll } from '@/lib/api';
import Link from 'next/link';
import Etiquette from '@/components/Etiquette';

const CATEGORIES = [
  { valeur: 'salutations', label: 'Salutations' },
  { valeur: 'repas', label: 'Repas' },
  { valeur: 'tenue', label: 'Tenue' },
  { valeur: 'marches', label: 'Marchés' },
  { valeur: 'respect', label: 'Respect des aînés' },
  { valeur: 'sacre', label: 'Lieux sacrés' },
];

function Onglets({ active }) {
  const base = 'rounded-full border px-4 py-2 text-sm font-medium';
  const on = 'border-[#0F3D2E] bg-[#0F3D2E] text-white';
  const off = 'border-[#CFC3A6] bg-white text-[#1D2B24]';

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      <Link href="/pratiques" className={`${base} ${active ? off : on}`}>
        Toutes
      </Link>
      {CATEGORIES.map((c) => (
        <Link
          key={c.valeur}
          href={`/pratiques?categorie=${c.valeur}`}
          className={`${base} ${active === c.valeur ? on : off}`}
        >
          {c.label}
        </Link>
      ))}
    </div>
  );
}

async function Guide({ searchParams }) {
  const { categorie } = await searchParams;
  const active = CATEGORIES.some((c) => c.valeur === categorie) ? categorie : undefined;
  const pratiques = await apiGetAll(
  active ? `/pratiques/?categorie=${active}` : '/pratiques/'
);

  return (
    <>
      <Onglets active={active} />
      {pratiques.length === 0 ? (
        <p className="mt-6 text-[#4F5A54]">Aucune pratique dans cette catégorie pour l’instant.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h2>
                <Etiquette>{p.categorie_label}</Etiquette>
                {!p.valide && <Etiquette>À valider</Etiquette>}
              </div>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold text-[#0F3D2E]">À FAIRE</p>
                  <p className="mt-1 text-sm text-[#4F5A54]">{p.a_faire || '—'}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#A9402B]">À ÉVITER</p>
                  <p className="mt-1 text-sm text-[#4F5A54]">{p.a_eviter || '—'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function PratiquesPage({ searchParams }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">Guide des usages</h1>
        <p className="mt-2 text-[#4F5A54]">
          Les coutumes à connaître pour voyager en comprenant.
        </p>
        <Suspense fallback={<p className="mt-6">Chargement du guide…</p>}>
          <Guide searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}