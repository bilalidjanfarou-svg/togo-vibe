import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet, apiGetAll } from '@/lib/api';
import Etiquette from '@/components/Etiquette';

function Section({ titre, vide, children }) {
  return (
    <>
      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{titre}</h2>
      {vide ? <p className="mt-2 text-[#4F5A54]">À venir.</p> : children}
    </>
  );
}

async function Region({ params }) {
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

  return (
    <>
      <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">Région {region.nom}</h1>
      <p className="mt-2 text-lg">{region.description}</p>

      <Section titre="Lieux à découvrir" vide={lieux.length === 0}>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {lieux.map((l) => (
            <Link
              key={l.id}
              href={`/lieux/${l.slug}`}
              className="rounded-xl border border-[#E5DCC8] bg-white p-4 hover:border-[#0F3D2E]"
            >
              <p className="font-semibold text-[#0F3D2E]">{l.nom}</p>
              <p className="text-sm text-[#4F5A54]">{l.categorie_label}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section titre="Usages locaux" vide={pratiques.length === 0}>
        <div className="mt-4 grid gap-3">
          {pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-[#0F3D2E]">{p.titre}</p>
                {!p.valide && <Etiquette>À valider</Etiquette>}
              </div>
              <p className="mt-1 text-sm text-[#4F5A54]">{p.a_faire}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section titre="Fêtes" vide={fetes.length === 0}>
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

      <Section titre="Gastronomie" vide={plats.length === 0}>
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

export default function RegionPage({ params }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">← Accueil</Link>
        <Suspense fallback={<p className="mt-6">Chargement de la région…</p>}>
          <Region params={params} />
        </Suspense>
      </section>
    </main>
  );
}