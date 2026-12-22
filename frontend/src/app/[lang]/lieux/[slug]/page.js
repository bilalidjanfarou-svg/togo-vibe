import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from '@/components/LienLocal';
import { apiGet, apiGetPour } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import { alternates, resume } from '@/lib/seo';
import Etiquette from '@/components/Etiquette';
import BlocSignalement from '@/components/BlocSignalement';
async function Fiche({ params }) {
  const t = await getDictionary();
  const { slug } = await params;
  const lieu = await apiGet(`/lieux/${slug}/`);

  if (!lieu) {
    notFound();
  }
    const galerie = (lieu.photos ?? []).filter((photo) => photo.fichier !== lieu.image);
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{lieu.nom}</h1>
        <Etiquette>{t.categoriesLieu[lieu.categorie] ?? lieu.categorie_label}</Etiquette>
      </div>
      <p className="mt-1 text-sm text-[#4F5A54]">
        {t.commun.regionNom.replace('{nom}', lieu.region_nom)}
      </p>

      {lieu.image && (
        <figure className="mt-6">
          <img
            src={lieu.image}
            alt={lieu.nom}
            className="h-72 w-full rounded-xl object-cover"
          />
          {lieu.image_credit && (
            <figcaption className="mt-1 text-xs text-[#4F5A54]">
              {t.commun.photo} {lieu.image_credit}
              {lieu.image_licence ? `, ${lieu.image_licence}` : ''}
            </figcaption>
          )}
          {lieu.image_source_url && (
            <figcaption className="mt-1 text-xs text-[#4F5A54]">
              <a
                href={lieu.image_source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {t.commun.source}
              </a>
            </figcaption>
          )}
        </figure>
      )}

            {galerie.length > 0 && (
        <section className="mt-6" aria-labelledby="titre-galerie">
          <h2 id="titre-galerie" className="text-2xl font-semibold text-[#0F3D2E]">
            {t.fiche.galerie}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {galerie.map((photo) => (
              <figure key={photo.id}>
                <img
                  src={photo.fichier}
                  alt={photo.texte_alternatif}
                  loading="lazy"
                  className="h-48 w-full rounded-xl object-cover"
                />
                <figcaption className="mt-1 text-xs text-[#4F5A54]">{photo.credit}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      
      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{t.fiche.paysage}</h2>
      <p className="mt-2">{lieu.description_paysage || t.commun.aVenir}</p>
      <BlocSignalement chemin={`/lieux/${slug}`} />
      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{t.fiche.pratiques}</h2>
      {lieu.pratiques.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">{t.fiche.aucunePratique}</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {lieu.pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h3>
                <Etiquette>{t.categoriesPratique[p.categorie] ?? p.categorie_label}</Etiquette>
                {!p.valide && <Etiquette>{t.commun.aValider}</Etiquette>}
              </div>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold text-[#0F3D2E]">{t.commun.aFaire}</p>
                  <p className="mt-1 text-sm text-[#4F5A54]">{p.a_faire || '—'}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#A9402B]">{t.commun.aEviter}</p>
                  <p className="mt-1 text-sm text-[#4F5A54]">{p.a_eviter || '—'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{t.fiche.fetes}</h2>
      {lieu.fetes.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">{t.fiche.aucuneFete}</p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {lieu.fetes.map((f) => (
            <li key={f.id} className="rounded-xl border border-[#E5DCC8] bg-white p-4">
              <span className="font-semibold text-[#0F3D2E]">{f.nom}</span>
              {f.peuple && <span className="text-[#4F5A54]"> · {f.peuple}</span>}
              {f.periode && <span className="text-[#4F5A54]"> · {f.periode}</span>}
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">{t.fiche.infos}</h2>
      <p className="mt-2">{lieu.infos_pratiques || t.commun.aVenir}</p>
    </>
  );
}

export async function generateMetadata({ params }) {
  'use cache';
  const { lang: langue, slug } = await params;
  const lieu = await apiGetPour(langue, `/lieux/${slug}/`);
  if (!lieu) return {};

  const description = resume(lieu.description_paysage);
  return {
    title: lieu.nom,
    description,
    alternates: alternates(`/lieux/${slug}`, langue),
    openGraph: {
      title: lieu.nom,
      description,
      images: lieu.image ? [lieu.image] : [],
    },
  };
}

export default async function LieuPage({ params }) {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/lieux" className="text-sm text-[#A9402B]">{t.fiche.retour}</Link>
        <Suspense fallback={<p className="mt-6">{t.fiche.chargement}</p>}>
          <Fiche params={params} />
          
        </Suspense>
      </section>
    </main>
  );
}