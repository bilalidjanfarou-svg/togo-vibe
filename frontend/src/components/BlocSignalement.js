import { lang } from 'next/root-params';
import { getDictionary } from '@/lib/dictionnaires';
import FormulaireSignalement from '@/components/FormulaireSignalement';

export default async function BlocSignalement({ chemin }) {
  const t = await getDictionary();
  const langue = await lang();

  return (
    <FormulaireSignalement
      page={`/${langue}${chemin}`}
      langue={langue}
      textes={t.signalement}
    />
  );
}