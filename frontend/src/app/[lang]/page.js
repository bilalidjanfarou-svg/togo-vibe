import { Suspense } from 'react';
import Link from 'next/link';
import { apiGet } from '@/lib/api';

async function Regions() {
  const data = await apiGet('/regions/');

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {data.results.map((region) => (
        <Link
          key={region.id}
          href={`/regions/${region.slug}`}
          className="rounded-xl border border-[#E5DCC8] bg-white p-5 hover:border-[#0F3D2E]"
        >
          <h3 className="text-lg font-semibold text-[#0F3D2E]">{region.nom}</h3>
          <p className="mt-2 text-sm text-[#4F5A54]">{region.description}</p>
        </Link>
      ))}
    </div>
  );
}

async function Essentiel() {
  const data = await apiGet('/pratiques/');
  const pratiques = data.results.slice(0, 3);

  if (pratiques.length === 0) {
    return <p className="mt-6 text-[#4F5A54]">Les premiers usages arrivent bientôt.</p>;
  }

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {pratiques.map((p) => (
        <div key={p.id} className="rounded-xl border border-[#E5DCC8] bg-white p-5">
          <h3 className="text-lg font-semibold text-[#0F3D2E]">{p.titre}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-[#4F5A54]">{p.a_faire}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-20">
        <span className="rounded-full bg-[#F3E7C4] px-3 py-1 text-sm font-semibold text-[#5B4300]">
          Bienvenue au Togo
        </span>
        <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight text-[#0F3D2E]">
          Découvrez le Togo comme les Togolais le vivent.
        </h1>
        <p className="mt-6 max-w-2xl text-lg">
          Chaque lieu s’explore avec ses coutumes : saluer, partager un repas,
          respecter les aînés. Voyagez en comprenant.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/carte"
            className="rounded-lg bg-[#0F3D2E] px-6 py-3 font-semibold text-white"
          >
            Explorer la carte
          </Link>
          <Link
            href="/arrivee"
            className="rounded-lg border-2 border-[#0F3D2E] px-6 py-3 font-semibold text-[#0F3D2E]"
          >
            Je viens d’arriver
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-3xl font-bold text-[#0F3D2E]">Cinq régions, cinq visages</h2>
        <Suspense fallback={<p className="mt-6">Chargement des régions…</p>}>
          <Regions />
        </Suspense>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-3xl font-bold text-[#0F3D2E]">À savoir en arrivant</h2>
          <Link href="/pratiques" className="text-sm font-semibold text-[#A9402B]">
            Tout le guide des usages →
          </Link>
        </div>
        <Suspense fallback={<p className="mt-6">Chargement…</p>}>
          <Essentiel />
        </Suspense>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="rounded-2xl bg-[#0F3D2E] p-8 text-white">
          <h2 className="text-2xl font-bold">Vous venez d’arriver au Togo ?</h2>
          <p className="mt-2 max-w-2xl">
            Choisissez votre point d’entrée et recevez votre mini-guide : premiers
            mots, usages dans la rue et lieux à voir près de vous.
          </p>
          <Link
            href="/arrivee"
            className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#0F3D2E]"
          >
            Recevoir mon guide
          </Link>
        </div>
      </section>
    </main>
  );
}