import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';
import Etiquette from '@/components/Etiquette'


async function Fiche({ params }) {
  const { slug } = await params;
  const lieu = await apiGet(`/lieux/${slug}/`);

  if (!lieu) {
    notFound();
  }

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{lieu.nom}</h1>
        <Etiquette>{lieu.categorie_label}</Etiquette>
      </div>
      <p className="mt-1 text-sm text-[#4F5A54]">Région {lieu.region_nom}</p>
            {lieu.image && (
        <figure className="mt-6">
          <img
            src={lieu.image}
            alt={lieu.nom}
            className="h-72 w-full rounded-xl object-cover"
          />
          {lieu.image_credit && (
            <figcaption className="mt-1 text-xs text-[#4F5A54]">
              Photo : {lieu.image_credit}
            </figcaption>
          )}
        </figure>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Le paysage</h2>
      <p className="mt-2">{lieu.description_paysage || 'À venir.'}</p>

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Pratiques locales</h2>
      {lieu.pratiques.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">Aucune pratique renseignée pour l’instant.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {lieu.pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h3>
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

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Fêtes liées</h2>
      {lieu.fetes.length === 0 ? (
        <p className="mt-2 text-[#4F5A54]">Aucune fête renseignée pour l’instant.</p>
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

      <h2 className="mt-10 text-2xl font-semibold text-[#0F3D2E]">Infos pratiques</h2>
      <p className="mt-2">{lieu.infos_pratiques || 'À venir.'}</p>
    </>
  );
}

export default function LieuPage({ params }) {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/lieux" className="text-sm text-[#A9402B]">← Tous les lieux</Link>
        <Suspense fallback={<p className="mt-6">Chargement du lieu…</p>}>
          <Fiche params={params} />
        </Suspense>
      </section>
    </main>
  );
}