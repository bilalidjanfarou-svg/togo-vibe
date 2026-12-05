import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from '@/components/LienLocal';
import { apiGet, apiGetAll, apiGetPour } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import Etiquette from '@/components/Etiquette';
import BlocSignalement from '@/components/BlocSignalement';

function Section({ titre, vide, aVenir, children }) {
  return (
    <>
      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{titre}</h2>
      {vide ? <p className="mt-2 text-[#4F5A54]">{aVenir}</p> : children}
    </>
  );
}

async function Region({ params }) {
  const t = await getDictionary();
  const { slug } = await params;
  const region = await apiGet(`/regions/${slug}/`);

  if (!region) {
    notFound();
  }

  const [lieux, pratiques, fetes, plats] = await Promise.all([
    apiGetAll(`/lieux/?region__slug=${slug}`),
    apiGetAll(`/pratiques/?region__slug=${slug}`),
    apiGetAll(`/fetes/?region__slug=${slug}`),
    apiGetAll(`/plats/?region__slug=${slug}`),
  ]);
  const aVenir = t.commun.aVenir;

  return (
    <>
      <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">
        {t.commun.regionNom.replace('{nom}', region.nom)}
      </h1>
      <p className="mt-2 text-lg">{region.description}</p>

      <Section titre={t.regions.lieux} vide={lieux.length === 0} aVenir={aVenir}>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {lieux.map((l) => (
            <Link
              key={l.id}
              href={`/lieux/${l.slug}`}
              className="rounded-xl border border-[#E5DCC8] bg-white p-4 hover:border-[#0F3D2E]"
            >
              <p className="font-semibold text-[#0F3D2E]">{l.nom}</p>
              <p className="text-sm text-[#4F5A54]">
                {t.categoriesLieu[l.categorie] ?? l.categorie_label}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      <Section titre={t.regions.usages} vide={pratiques.length === 0} aVenir={aVenir}>
        <div className="mt-4 grid gap-3">
          {pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-[#0F3D2E]">{p.titre}</p>
                {!p.valide && <Etiquette>{t.commun.aValider}</Etiquette>}
              </div>
              <p className="mt-1 text-sm text-[#4F5A54]">{p.a_faire}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section titre={t.regions.fetes} vide={fetes.length === 0} aVenir={aVenir}>
        <ul className="mt-4 grid gap-3">
          {fetes.map((f) => (
            <li key={f.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <span className="font-semibold text-[#0F3D2E]">{f.nom}</span>
              {f.peuple && <span className="text-[#4F5A54]"> · {f.peuple}</span>}
              {f.periode && <span className="text-[#4F5A54]"> · {f.periode}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section titre={t.regions.gastronomie} vide={plats.length === 0} aVenir={aVenir}>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {plats.map((pl) => (
            <div key={pl.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <p className="font-semibold text-[#0F3D2E]">{pl.nom}</p>
              <p className="text-sm text-[#4F5A54]">{pl.description || '—'}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

export async function generateMetadata({ params }) {
  'use cache';
  const { lang: langue, slug } = await params;
  const region = await apiGetPour(langue, `/regions/${slug}/`);
  if (!region) return {};

  return {
    title: region.nom,
    description: resume(region.description),
    alternates: alternates(`/regions/${slug}`, langue),
  };
}

export default async function RegionPage({ params }) {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">{t.commun.accueilLien}</Link>
        <Suspense fallback={<p className="mt-6">{t.regions.chargement}</p>}>
          <Region params={params} />
          <BlocSignalement chemin={`/regions/${slug}`} />
        </Suspense>
      </section>
    </main>
  );
}