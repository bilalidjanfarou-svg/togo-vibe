import Link from '@/components/LienLocal';
import { getDictionary } from '@/lib/dictionnaires';

export default async function Footer() {
  const t = await getDictionary();

  return (
    <footer className="border-t border-[#E5DCC8] bg-[#FBF6EC]">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-[#4F5A54]">
        <p className="font-semibold text-[#0F3D2E]">Togo Vibe</p>
        <p className="mt-1">{t.footer.texte}</p>
        <p className="mt-1">{t.footer.carte}</p>
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
          <Link href="/confidentialite" className="font-semibold text-[#A9402B] underline">
            {t.footer.confidentialite}
          </Link>
          <Link href="/credits-photos" className="font-semibold text-[#A9402B] underline">
            {t.footer.credits}
          </Link>
        </p>
      </div>
    </footer>
  );
}