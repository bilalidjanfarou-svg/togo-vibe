import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';
import Etiquette from '@/components/Etiquette';

async function Guide({ params }) {
  const { slug } = await params;
  const point = await apiGet(`/points-entree/${slug}/`);

  if (!point) {
    notFound();
  }

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{point.nom}</h1>
        <Etiquette>{point.type_label}</Etiquette>
      </div>
      <p className="mt-4 text-lg">
        {point.message_bienvenue || 'Bienvenue au Togo !'}
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Premiers mots</h2>
      {point.expressions.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">À venir.</p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {point.expressions.map((e) => (
            <div key={e.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <p className="text-lg font-semibold text-[#0F3D2E]">{e.texte}</p>
              <p className="text-sm text-[#4F5A54]">
                {e.traduction} · {e.langue_label}
              </p>
              {!e.valide && <Etiquette>À valider avec un locuteur</Etiquette>}
            </div>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Dans la rue</h2>
      {point.pratiques.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">À venir.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {point.pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h3>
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

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Près de vous</h2>
      {point.lieux_proches.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">À venir.</p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {point.lieux_proches.map((l) => (
            <Link
              key={l.id}
              href={`/lieux/${l.slug}`}
              className="rounded-xl border border-[#E5DCC8] bg-white p-4 hover:border-[#0F3D2E]"
            >
              <p className="font-semibold text-[#0F3D2E]">{l.nom}</p>
              <p className="text-sm text-[#4F5A54]">
                {l.categorie_label} · {l.region_nom}
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default function GuideArriveePage({ params }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/arrivee" className="text-sm text-[#A9402B]">← Choisir un autre point d’entrée</Link>
        <Suspense fallback={<p className="mt-6">Chargement de votre guide…</p>}>
          <Guide params={params} />
        </Suspense>
      </section>
    </main>
  );
}