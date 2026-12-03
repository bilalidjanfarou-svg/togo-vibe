import { Suspense } from 'react';
import Link from 'next/link';
import { apiGetAll } from '@/lib/api';
import Etiquette from '@/components/Etiquette';

const LANGUES = [
  { valeur: 'ewe', label: 'Éwé' },
  { valeur: 'kabye', label: 'Kabyè' },
  { valeur: 'mina', label: 'Mina' },
];

async function Fetes() {
  const fetes = await apiGetAll('/fetes/');

  if (fetes.length === 0) {
    return <p className="mt-4 text-[#4F5A54]">Aucune fête renseignée pour l’instant.</p>;
  }

  return (
    <div className="mt-4 grid gap-3">
      {fetes.map((f)  => (
        <div key={f.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-[#0F3D2E]">{f.nom}</h3>
            {!f.valide && <Etiquette>À valider</Etiquette>}
          </div>
          <p className="mt-1 text-sm text-[#4F5A54]">
            {[f.peuple, f.periode].filter(Boolean).join(' · ') || '—'}
          </p>
          {f.description && <p className="mt-2 text-sm">{f.description}</p>}
        </div>
      ))}
    </div>
  );
}

function OngletsLangues({ active }) {
  const base = 'rounded-full border px-4 py-2 text-sm font-medium';
  const on = 'border-[#0F3D2E] bg-[#0F3D2E] text-white';
  const off = 'border-[#CFC3A6] bg-white text-[#1D2B24]';

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {LANGUES.map((l) => (
        <Link
          key={l.valeur}
          href={`/fetes-et-langues?langue=${l.valeur}`}
          className={`${base} ${active === l.valeur ? on : off}`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

async function Lexique({ searchParams }) {
  const { langue } = await searchParams;
  const active = LANGUES.some((l) => l.valeur === langue) ? langue : 'ewe';
  const expressions = await apiGetAll(`/expressions/?langue=${active}`);

  return (
    <>
      <OngletsLangues active={active} />
      {expressions.length === 0 ? (
        <p className="mt-4 text-[#4F5A54]">Aucune expression dans cette langue pour l’instant.</p>
      ) : (
        <div className="mt-4 grid gap-3">
          {expressions.map((e) => (
            <div
              key={e.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DCC8] bg-white p-4"
            >
              <span className="text-lg font-semibold text-[#0F3D2E]">{e.texte}</span>
              <span className="text-[#4F5A54]">{e.traduction}</span>
              {!e.valide && <Etiquette>À valider avec un locuteur</Etiquette>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function FetesEtLanguesPage({ searchParams }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">Fêtes et langues</h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-[#0F3D2E]">Calendrier des fêtes</h2>
            <Suspense fallback={<p className="mt-4">Chargement des fêtes…</p>}>
              <Fetes />
            </Suspense>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[#0F3D2E]">Mini-lexique</h2>
            <Suspense fallback={<p className="mt-4">Chargement du lexique…</p>}>
              <Lexique searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}