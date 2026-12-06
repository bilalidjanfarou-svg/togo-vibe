import { Suspense } from 'react';
import Link from '@/components/LienLocal';
import { apiGetAll } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import Etiquette from '@/components/Etiquette';
import { alternatesCourants } from '@/lib/seo';

const LANGUES = ['ewe', 'kabye', 'mina'];

async function Fetes() {
  const t = await getDictionary();
  const fetes = await apiGetAll('/fetes/');

  if (fetes.length === 0) {
    return <p className="mt-4 text-[#4F5A54]">{t.fetes.aucuneFete}</p>;
  }

  return (
    <div className="mt-4 grid gap-3">
      {fetes.map((f) => (
        <div key={f.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-[#0F3D2E]">{f.nom}</h3>
            {!f.valide && <Etiquette>{t.commun.aValider}</Etiquette>}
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

function OngletsLangues({ active, t }) {
  const base = 'rounded-full border px-4 py-2 text-sm font-medium';
  const on = 'border-[#0F3D2E] bg-[#0F3D2E] text-white';
  const off = 'border-[#CFC3A6] bg-white text-[#1D2B24]';

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {LANGUES.map((l) => (
        <Link
          key={l}
          href={`/fetes-et-langues?langue=${l}`}
          className={`${base} ${active === l ? on : off}`}
        >
          {t.langues[l]}
        </Link>
      ))}
    </div>
  );
}

async function Lexique({ searchParams }) {
  const t = await getDictionary();
  const { langue } = await searchParams;
  const active = LANGUES.includes(langue) ? langue : 'ewe';
  const expressions = await apiGetAll(`/expressions/?langue=${active}`);

  return (
    <>
      <OngletsLangues active={active} t={t} />
      {expressions.length === 0 ? (
        <p className="mt-4 text-[#4F5A54]">{t.fetes.aucuneExpression}</p>
      ) : (
        <div className="mt-4 grid gap-3">
          {expressions.map((e) => (
            <div
              key={e.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DCC8] bg-white p-4"
            >
              <span className="text-lg font-semibold text-[#0F3D2E]">{e.texte}</span>
              <span className="text-[#4F5A54]">{e.traduction}</span>
              {!e.valide && <Etiquette>{t.fetes.aValiderLocuteur}</Etiquette>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export async function generateMetadata() {
  const t = await getDictionary();
  return { title: t.fetes.titre, alternates: await alternatesCourants('/fetes-et-langues') };
}

export default async function FetesEtLanguesPage({ searchParams }) {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{t.fetes.titre}</h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-[#0F3D2E]">{t.fetes.calendrier}</h2>
            <Suspense fallback={<p className="mt-4">{t.fetes.chargementFetes}</p>}>
              <Fetes />
            </Suspense>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[#0F3D2E]">{t.fetes.lexique}</h2>
            <Suspense fallback={<p className="mt-4">{t.fetes.chargementLexique}</p>}>
              <Lexique searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}