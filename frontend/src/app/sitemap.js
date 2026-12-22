import { cacheLife } from 'next/cache';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

async function tousLesSlugs(chemin) {
  'use cache';
  cacheLife('hours');

  const slugs = [];
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(`${API}${chemin}?page=${page}`);
    if (!res.ok) break;
    const data = await res.json();
    slugs.push(...data.results.map((element) => element.slug));
    if (!data.next) break;
  }
  return slugs;
}

function entrees(chemin) {
  const fin = chemin === '/' ? '' : chemin;
  const fr = `${SITE_URL}/fr${fin}`;
  const en = `${SITE_URL}/en${fin}`;
  return [
    { url: fr, alternates: { languages: { fr, en } } },
    { url: en, alternates: { languages: { fr, en } } },
  ];
}

export default async function sitemap() {
  const statiques = ['/', '/carte', '/lieux', '/pratiques', '/fetes-et-langues', '/arrivee', '/confidentialite', '/credits-photos'];
  const [lieux, regions, points] = await Promise.all([
    tousLesSlugs('/lieux/'),
    tousLesSlugs('/regions/'),
    tousLesSlugs('/points-entree/'),
  ]);

  const chemins = [
    ...statiques,
    ...lieux.map((s) => `/lieux/${s}`),
    ...regions.map((s) => `/regions/${s}`),
    ...points.map((s) => `/arrivee/${s}`),
  ];

  

  return chemins.flatMap(entrees);
}
