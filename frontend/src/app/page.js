import { Suspense } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

async function Regions() {
  const res = await fetch(`${API}/regions/`);
  if (!res.ok) {
    throw new Error('Impossible de charger les régions');
  }
  const data = await res.json();

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.results.map((region) => (
        <div
          key={region.id}
          className="rounded-xl border border-[#E5DCC8] bg-white p-5"
        >
          <h3 className="text-xl font-semibold text-[#0F3D2E]">{region.nom}</h3>
          <p className="mt-2 text-sm text-[#4F5A54]">{region.description}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-5xl font-bold text-[#0F3D2E]">Togo Vibe</h1>
        <p className="mt-4 text-lg">
          Découvrez le Togo comme les Togolais le vivent.
        </p>

        <Link
           href="/lieux"
          className="mt-6 inline-block rounded-lg bg-[#0F3D2E] px-5 py-3 font-semibold text-white"
          >
          Explorer les lieux
        </Link>
        <Link
          href="/carte"
          className="ml-3 mt-6 inline-block rounded-lg border-2 border-[#0F3D2E] px-5 py-3 font-semibold text-[#0F3D2E]"
>
          Voir la carte
        </Link>
        <h2 className="mt-12 text-2xl font-semibold text-[#0F3D2E]">
          Cinq régions, cinq visages
        </h2>

        <Suspense fallback={<p className="mt-6">Chargement des régions…</p>}>
          <Regions />
        </Suspense>
      </section>
    </main>
  );
}