import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet, apiGetAll } from '@/lib/api';
import Etiquette from '@/components/Etiquette';

const CATEGORIES = [
  { valeur: 'nature', label: 'Nature' },
  { valeur: 'ville', label: 'Villes' },
  { valeur: 'culturel', label: 'Sites culturels' },
  { valeur: 'marche', label: 'Marchés' },
];

function lien({ region, categorie, page }) {
  const q = new URLSearchParams();
  if (region) q.set('region', region);
  if (categorie) q.set('categorie', categorie);
  if (page > 1) q.set('page', String(page));
  const texte = q.toString();
  return texte ? `/lieux?${texte}` : '/lieux';
}

function Puce({ href, actif, children }) {
  const style = actif
    ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
    : 'border-[#CFC3A6] bg-white text-[#1D2B24]';
  return (
    <Link href={href} className={`rounded-full border px-4 py-2 text-sm font-medium ${style}`}>
      {children}
    </Link>
  );
}

async function Lieux({ searchParams }) {
  const params = await searchParams;
  const regions = await apiGetAll('/regions/');

  const region = regions.some((r) => r.slug === params.region) ? params.region : undefined;
  const categorie = CATEGORIES.some((c) => c.valeur === params.categorie)
    ? params.categorie
    : undefined;
  const page = Math.max(1, parseInt(params.page, 10) || 1);

  const q = new URLSearchParams();
  if (region) q.set('region__slug', region);
  if (categorie) q.set('categorie', categorie);
  q.set('page', String(page));

  const data = await apiGet(`/lieux/?${q.toString()}`);
  if (!data) {
    notFound();
  }

  return (
    <>
      <div className="mt-6">
        <p className="text-sm font-semibold text-[#0F3D2E]">Région</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Puce href={lien({ categorie })} actif={!region}>Toutes</Puce>
          {regions.map((r) => (
            <Puce key={r.id} href={lien({ region: r.slug, categorie })} actif={region === r.slug}>
              {r.nom}
            </Puce>
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-[#0F3D2E]">Catégorie</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Puce href={lien({ region })} actif={!categorie}>Toutes</Puce>
          {CATEGORIES.map((c) => (
            <Puce key={c.valeur} href={lien({ region, categorie: c.valeur })} actif={categorie === c.valeur}>
              {c.label}
            </Puce>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-[#4F5A54]">{data.count} lieu(x)</p>

      {data.results.length === 0 ? (
        <p className="mt-4 text-[#4F5A54]">Aucun lieu ne correspond à ces filtres.</p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.results.map((lieu) => (
            <Link
              key={lieu.id}
              href={`/lieux/${lieu.slug}`}
              className="rounded-xl border border-[#E5DCC8] bg-white p-5 hover:border-[#0F3D2E]"
            >
                            {lieu.image && (
                <img
                  src={lieu.image}
                  alt={lieu.nom}
                  loading="lazy"
                  className="mb-3 h-40 w-full rounded-lg object-cover"
                />
              )}
              <Etiquette>{lieu.categorie_label}</Etiquette>
              <h2 className="mt-3 text-xl font-semibold text-[#0F3D2E]">{lieu.nom}</h2>
              <p className="mt-1 text-sm text-[#4F5A54]">Région {lieu.region_nom}</p>
            </Link>
          ))}
        </div>
      )}

      {(data.previous || data.next) && (
        <nav className="mt-8 flex items-center justify-between text-sm font-semibold">
          {data.previous ? (
            <Link href={lien({ region, categorie, page: page - 1 })} className="text-[#A9402B]">
              ← Précédent
            </Link>
          ) : (
            <span />
          )}
          <span className="text-[#4F5A54]">Page {page}</span>
          {data.next ? (
            <Link href={lien({ region, categorie, page: page + 1 })} className="text-[#A9402B]">
              Suivant →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}

export default function LieuxPage({ searchParams }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">Les lieux</h1>
        <Suspense fallback={<p className="mt-6">Chargement des lieux…</p>}>
          <Lieux searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}