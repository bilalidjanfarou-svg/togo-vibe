import Link from '@/components/LienLocal';
import { getDictionary } from '@/lib/dictionnaires';
import { alternatesCourants } from '@/lib/seo';

export async function generateMetadata() {
  const t = await getDictionary();
  return {
    title: t.confidentialite.titre,
    alternates: await alternatesCourants('/confidentialite'),
  };
}

export default async function ConfidentialitePage() {
  const t = await getDictionary();
  const c = t.confidentialite;

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#1D2B24]">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-[#A9402B]">{t.commun.accueilLien}</Link>
        <h1 className="mt-4 text-4xl font-bold text-[#0F3D2E]">{c.titre}</h1>
        <p className="mt-2 text-sm text-[#4F5A54]">{c.miseAJour}</p>
        <p className="mt-6">{c.intro}</p>

        {c.sections.map((section) => (
          <section key={section.titre} className="mt-8">
            <h2 className="text-2xl font-semibold text-[#0F3D2E]">{section.titre}</h2>
            {section.paragraphes.map((paragraphe) => (
              <p key={paragraphe} className="mt-2 leading-relaxed">{paragraphe}</p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}