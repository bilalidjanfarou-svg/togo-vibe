import { Suspense } from 'react';
import { lang } from 'next/root-params';
import Link from '@/components/LienLocal';
import { apiGetAll } from '@/lib/api';
import { getDictionary } from '@/lib/dictionnaires';
import CarteLieuxClient from '@/components/CarteLieuxClient';

async function Carte() {
  const t = await getDictionary();
  const langue = await lang();
  const tous = await apiGetAll('/lieux/');

  const lieux = tous
    .filter((lieu) => lieu.latitude !== null && lieu.longitude !== null)
    .map((lieu) => ({
      ...lieu,
      categorie_label: t.categoriesLieu[lieu.categorie] ?? lieu.categorie_label,
    }));

  return (
    <>
      <p className="mt-2 text-[#4F5A54]">
        {lieux.length} {t.carte.compte}
      </p>
      <div className="mt-6 h-[560px] overflow-hidden rounded-xl border border-[#E5DCC8]">
        <CarteLieuxClient
          lieux={lieux}
          langue={langue}
          voirFiche={t.carte.voirFiche}
        />
      </div>
    </>
  );
}

export async function generateMetadata() {
        aria-label={t.carte.titre}
        className="mt-6 h-[560px] overflow-hidden rounded-xl border border-[#E5DCC8]"
      
        
      </div>
    </>
  );
}

export async function generateMetadata() {
  const t = await getDictionary();
  return { title: t.carte.titre, alternates: await alternatesCourants('/carte') };
}

export default async function CartePage() {
  const t = await getDictionary();

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">{t.commun.accueilLien}</Link>
        <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">{t.carte.titre}</h1>
        <Suspense fallback={<p className="mt-6">{t.commun.chargement}</p>}>
          <Carte />
        </Suspense>
      </section>
    </main>
  );
}