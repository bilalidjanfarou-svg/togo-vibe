const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

export async function apiGet(path) {
  const res = await fetch(`${API}${path}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Erreur API ${res.status} sur ${path}`);
  }
  return res.json();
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