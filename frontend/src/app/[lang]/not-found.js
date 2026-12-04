import Link from '@/components/LienLocal';
import { getDictionary } from '@/lib/dictionnaires';

export default async function NotFound() {
  const t = (await getDictionary()).introuvable;

  return (
    <main className="min-h-[60vh] bg-[#FBF6EC] px-6 py-20 text-center text-[#1D2B24]">
      <h1 className="text-3xl font-bold text-[#0F3D2E]">{t.titre}</h1>
      <p className="mx-auto mt-3 max-w-md text-[#4F5A54]">{t.texte}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#0F3D2E] px-6 py-3 font-semibold text-white"
        >
          {t.accueil}
        </Link>
        <Link
          href="/lieux"
          className="rounded-lg border-2 border-[#0F3D2E] px-6 py-3 font-semibold text-[#0F3D2E]"
        >
          {t.lieux}
        </Link>
      </div>
    </main>
  );
}