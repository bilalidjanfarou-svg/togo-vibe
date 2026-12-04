'use client';

import { useParams } from 'next/navigation';
import fr from '@/dictionaries/fr.json';
import en from '@/dictionaries/en.json';

export default function ErreurPage() {
  const { lang } = useParams();
  const t = (lang === 'en' ? en : fr).erreur;

  return (
    <main className="min-h-[60vh] bg-[#FBF6EC] px-6 py-20 text-center text-[#1D2B24]">
      <h1 className="text-3xl font-bold text-[#0F3D2E]">{t.titre}</h1>
      <p className="mx-auto mt-3 max-w-md text-[#4F5A54]">{t.texte}</p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 rounded-lg bg-[#0F3D2E] px-6 py-3 font-semibold text-white"
      >
        {t.bouton}
      </button>
    </main>
  );
}