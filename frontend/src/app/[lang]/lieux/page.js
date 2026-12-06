import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from '@/components/LienLocal';
import { apiGet, apiGetAll } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import Etiquette from '@/components/Etiquette';
import { alternatesCourants } from '@/lib/seo';

const CATEGORIES = ['nature', 'ville', 'culturel', 'marche'];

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
  const t = await getDictionary();
  const params = await searchParams;
  const regions = await apiGetAll('/regions/');

  const region = regions.some((r) => r.slug === params.region) ? params.region : undefined;
  const categorie = CATEGORIES.includes(params.categorie) ? params.categorie : undefined;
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
        <p className="text-sm font-semibold text-[#0F3D2E]">{t.lieux.filtreRegion}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Puce href={lien({ categorie })} actif={!region}>{t.lieux.toutes}</Puce>
          {regions.map((r) => (
            <Puce key={r.id} href={lien({ region: r.slug, categorie })} actif={region === r.slug}>
              {r.nom}
            </Puce>
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-[#0F3D2E]">{t.lieux.filtreCategorie}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Puce href={lien({ region })} actif={!categorie}>{t.lieux.toutes}</Puce>
          {CATEGORIES.map((c) => (
            <Puce key={c} href={lien({ region, categorie: c })} actif={categorie === c}>
              {t.categoriesLieu[c]}
            </Puce>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-[#4F5A54]">
        {data.count} {t.lieux.compte}
      </p>

      {data.results.length === 0 ? (
        <p className="mt-4 text-[#4F5A54]">{t.lieux.aucun}</p>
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
              <Etiquette>{t.categoriesLieu[lieu.categorie] ?? lieu.categorie_label}</Etiquette>
              <h2 className="mt-3 text-xl font-semibold text-[#0F3D2E]">{lieu.nom}</h2>
              <p className="mt-1 text-sm text-[#4F5A54]">
                {t.commun.regionNom.replace('{nom}', lieu.region_nom)}
              </p>
            </Link>
          ))}
        </div>
      )}

      {(data.previous || data.next) && (
        <nav className="mt-8 flex items-center justify-between text-sm font-semibold">
          {data.previous ? (
            <Link href={lien({ region, categorie, page: page - 1 })} className="text-[#A9402B]">
              {t.lieux.precedent}
            </Link>
          ) : (
            <span />
          )}
          <span className="text-[#4F5A54]">
            {t.lieux.page} {page}
          </span>
          {data.next ? (
            <Link href={lien({ region, categorie, page: page + 1 })} className="text-[#A9402B]">
              {t.lieux.suivant}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}

export async function generateMetadata() {
  const t = await getDictionary();
  return { title: t.lieux.titre, alternates: await alternatesCourants('/lieux') };
}

export default async function LieuxPage({ searchParams }) {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{t.lieux.titre}</h1>
        <Suspense fallback={<p className="mt-6">{t.lieux.chargement}</p>}>
          <Lieux searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}