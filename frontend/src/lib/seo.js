import { lang } from 'next/root-params';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export function alternates(chemin, langue) {
  const fin = chemin === '/' ? '' : chemin;
  return {
    canonical: `/${langue}${fin}`,
    languages: {
      fr: `/fr${fin}`,
      en: `/en${fin}`,
      'x-default': `/fr${fin}`,
    },
  };
}

export async function alternatesCourants(chemin) {
  return alternates(chemin, await lang());
}

export function resume(texte) {
  if (!texte) return undefined;
  const net = texte.replace(/\s+/g, ' ').trim();
  return net.length > 160 ? `${net.slice(0, 157)}…` : net;
}