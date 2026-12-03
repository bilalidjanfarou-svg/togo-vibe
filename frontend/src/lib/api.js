import { cacheLife } from 'next/cache';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

async function chargerJson(url) {
  'use cache';
  cacheLife('minutes');

  const res = await fetch(url);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Erreur API ${res.status} sur ${url}`);
  }
  return res.json();
}

export async function apiGet(path) {
  return chargerJson(`${API}${path}`);
}

export async function apiGetAll(path) {
  const separateur = path.includes('?') ? '&' : '?';
  const elements = [];

  for (let page = 1; page <= 50; page++) {
    const data = await apiGet(`${path}${separateur}page=${page}`);
    if (!data) break;
    elements.push(...data.results);
    if (!data.next) break;
  }

  return elements;
}