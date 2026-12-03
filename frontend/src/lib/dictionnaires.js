import { lang } from 'next/root-params';
import { notFound } from 'next/navigation';

const dictionnaires = {
  fr: () => import('@/dictionaries/fr.json').then((m) => m.default),
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
};

export async function getDictionary() {
  const langue = await lang();
  if (!(langue in dictionnaires)) {
    notFound();
  }
  return dictionnaires[langue]();
}