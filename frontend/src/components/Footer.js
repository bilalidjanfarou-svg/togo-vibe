import { getDictionary } from '@/lib/dictionnaires';

export default async function Footer() {
  const t = await getDictionary();

  return (
    <footer className="border-t border-[#E5DCC8] bg-[#FBF6EC]">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-[#4F5A54]">
        <p className="font-semibold text-[#0F3D2E]">Togo Vibe</p>
        <p className="mt-1">{t.footer.texte}</p>
        <p className="mt-1">{t.footer.carte}</p>
      </div>
    </footer>
  );
}