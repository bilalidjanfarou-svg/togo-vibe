import { describe, expect, it, vi } from 'vitest';

vi.mock('next/root-params', () => ({ lang: async () => 'fr' }));

import { alternates, resume } from './seo';

describe('alternates', () => {
  it('construit les adresses des deux langues', () => {
    const a = alternates('/lieux/mont-agou', 'en');
    expect(a.canonical).toBe('/en/lieux/mont-agou');
    expect(a.languages.fr).toBe('/fr/lieux/mont-agou');
    expect(a.languages.en).toBe('/en/lieux/mont-agou');
  });

  it('gère l’accueil sans double barre', () => {
    expect(alternates('/', 'fr').canonical).toBe('/fr');
  });
});

describe('resume', () => {
  it('renvoie undefined pour un texte vide', () => {
    expect(resume('')).toBeUndefined();
    expect(resume(undefined)).toBeUndefined();
  });

  it('nettoie les espaces d’un texte court', () => {
    expect(resume('Bonjour   le\n monde')).toBe('Bonjour le monde');
  });

  it('coupe un texte long à 160 caractères avec une ellipse', () => {
    const resultat = resume('a'.repeat(300));
    expect(resultat).toHaveLength(158);
    expect(resultat.endsWith('…')).toBe(true);
  });
});