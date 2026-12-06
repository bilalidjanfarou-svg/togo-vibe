import { Suspense } from 'react';
import Link from '@/components/LienLocal';
import { apiGetAll } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import Etiquette from '@/components/Etiquette';
import BlocSignalement from '@/components/BlocSignalement';
import { alternatesCourants } from '@/lib/seo';


const CATEGORIES = ['salutations', 'repas', 'tenue', 'marches', 'respect', 'sacre'];

function Onglets({ active, t }) {
  const base = 'rounded-full border px-4 py-2 text-sm font-medium';
  const on = 'border-[#0F3D2E] bg-[#0F3D2E] text-white';
  const off = 'border-[#CFC3A6] bg-white text-[#1D2B24]';

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      <Link href="/pratiques" className={`${base} ${active ? off : on}`}>
        {t.pratiques.toutes}
      </Link>
      {CATEGORIES.map((c) => (
        <Link
          key={c}
          href={`/pratiques?categorie=${c}`}
          className={`${base} ${active === c ? on : off}`}
        >
          {t.categoriesPratique[c]}
        </Link>
      ))}
    </div>
  );
}

async function Guide({ searchParams }) {
  const t = await getDictionary();
  const { categorie } = await searchParams;
  const active = CATEGORIES.includes(categorie) ? categorie : undefined;
  const pratiques = await apiGetAll(
    active ? `/pratiques/?categorie=${active}` : '/pratiques/'
  );

  return (
    <>
      <Onglets active={active} t={t} />
      {pratiques.length === 0 ? (
        <p className="mt-6 text-[#4F5A54]">{t.pratiques.aucune}</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {pratiques.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h2>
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
      <BlocSignalement chemin="/pratiques" />
    </>
  );
}

export async function generateMetadata() {
  const t = await getDictionary();
  return { title: t.pratiques.titre, alternates: await alternatesCourants('/pratiques') };
}

export default async function PratiquesPage({ searchParams }) {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-[#0F3D2E]">{t.pratiques.titre}</h1>
        <p className="mt-2 text-[#4F5A54]">{t.pratiques.intro}</p>
        <Suspense fallback={<p className="mt-6">{t.pratiques.chargement}</p>}>
          <Guide searchParams={searchParams} />
          
        </Suspense>
      </section>
    </main>
  );
}