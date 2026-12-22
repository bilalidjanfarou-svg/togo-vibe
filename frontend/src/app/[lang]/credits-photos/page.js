import { Suspense } from 'react';
import { lang } from 'next/root-params';
import Link from '@/components/LienLocal';
import { apiGet } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import { alternatesCourants } from '@/lib/seo';

export async function generateMetadata() {
  const t = await getDictionary();
  return {
    title: t.credits.titre,
    alternates: await alternatesCourants('/credits-photos'),
  };
}

function formaterDate(iso, langue) {
  if (!iso) return null;
  const lieuDate = langue === 'en' ? 'en-GB' : 'fr-FR';
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(lieuDate, {
    dateStyle: 'long',
    timeZone: 'UTC',
  });
}

async function Credits() {
  const t = await getDictionary();
  const langue = await lang();
  const c = t.credits;
  const regions = await apiGet('/mediatheque/');

  if (!regions || regions.length === 0) {
    return <p className="mt-6 text-[#4F5A54]">{c.aucune}</p>;
  }

  return (
    <>
      {regions.map((region) => (
        <section key={region.slug} className="mt-10">
          <h2 className="text-2xl font-semibold text-[#0F3D2E]">{region.nom}</h2>

          {region.destinations.map((destination) => (
            <div key={destination.slug} className="mt-6">
              <h3 className="text-lg font-semibold text-[#0F3D2E]">
                <Link href={`/lieux/${destination.slug}`} className="underline">
                  {destination.nom}
                </Link>
              </h3>

              <ul className="mt-3 grid gap-4">
                {destination.photos.map((photo) => (
                  <li
                    key={photo.id}
                    className="flex flex-col gap-4 rounded-xl border border-[#E5DCC8] bg-white p-4 sm:flex-row"
                  >
                    <img
                      src={photo.fichier}
                      alt={photo.texte_alternatif}
                      loading="lazy"
                      className="h-32 w-full rounded-lg object-cover sm:w-48"
                    />
                    <dl className="grid content-start gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
                      <dt className="font-semibold text-[#0F3D2E]">{c.auteur}</dt>
                      <dd>{photo.auteur || '—'}</dd>

                      <dt className="font-semibold text-[#0F3D2E]">{c.licence}</dt>
                      <dd>
                        {photo.licence_url ? (
                          <a href={photo.licence_url} className="underline">
                            {photo.licence_label}
                          </a>
                        ) : (
                          photo.licence_label || '—'
                        )}
                      </dd>

                      <dt className="font-semibold text-[#0F3D2E]">{c.source}</dt>
                      <dd>
                        {photo.source_url ? (
                          <a href={photo.source_url} className="underline">
                            {photo.source_nom || c.voirSource}
                          </a>
                        ) : (
                          photo.source_nom || '—'
                        )}
                      </dd>

                      {photo.date_prise_vue && (
                        <>
                          <dt className="font-semibold text-[#0F3D2E]">{c.date}</dt>
                          <dd>{formaterDate(photo.date_prise_vue, langue)}</dd>
                        </>
                      )}

                      {photo.modifications && (
                        <>
                          <dt className="font-semibold text-[#0F3D2E]">{c.modifications}</dt>
                          <dd>{photo.modifications}</dd>
                        </>
                      )}
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

export default async function CreditsPhotosPage() {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">{t.commun.accueilLien}</Link>
        <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">{t.credits.titre}</h1>
        <p className="mt-4">{t.credits.intro}</p>
        <Suspense fallback={<p className="mt-6">{t.credits.chargement}</p>}>
          <Credits />
        </Suspense>
      </article>
    </main>
  );
}