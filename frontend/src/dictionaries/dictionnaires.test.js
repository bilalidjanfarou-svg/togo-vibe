import { describe, expect, it } from 'vitest';
import fr from './fr.json';
import en from './en.json';

function aplatir(objet, prefixe = '') {
  return Object.entries(objet).flatMap(([cle, valeur]) =>
    typeof valeur === 'object' && valeur !== null
      ? aplatir(valeur, `${prefixe}${cle}.`)
      : [[`${prefixe}${cle}`, valeur]]
  );
}

describe('dictionnaires FR et EN', () => {
  it('ont exactement les mêmes clés', () => {
    const clesFr = aplatir(fr).map(([cle]) => cle).sort();
    const clesEn = aplatir(en).map(([cle]) => cle).sort();
    expect(clesEn).toEqual(clesFr);
  });

  it('n’ont aucun texte vide', () => {
    for (const dictionnaire of [fr, en]) {
      for (const [cle, valeur] of aplatir(dictionnaire)) {
        expect(String(valeur).trim(), cle).not.toBe('');
      }
    }
  });
});