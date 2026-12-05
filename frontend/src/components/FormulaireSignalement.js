'use client';

import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

export default function FormulaireSignalement({ page, langue, textes }) {
  const [ouvert, setOuvert] = useState(false);
  const [statut, setStatut] = useState('repos');

  async function envoyer(evenement) {
    evenement.preventDefault();
    const formulaire = evenement.currentTarget;
    const donnees = new FormData(formulaire);
    const message = String(donnees.get('message') ?? '').trim();

    if (message.length < 10) {
      setStatut('invalide');
      return;
    }

    setStatut('envoi');
    try {
      const res = await fetch(`${API}/signalements/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page,
          langue,
          message,
          email: String(donnees.get('email') ?? '').trim(),
          site_web: String(donnees.get('site_web') ?? ''),
        }),
      });

      if (res.status === 429) {
        setStatut('trop');
      } else if (!res.ok) {
        setStatut('erreur');
      } else {
        setStatut('ok');
        formulaire.reset();
      }
    } catch {
      setStatut('erreur');
    }
  }

  if (!ouvert) {
    return (
      <div className="mt-12">
        <button
          type="button"
          onClick={() => setOuvert(true)}
          className="text-sm font-semibold text-[#A9402B] underline"
        >
          {textes.bouton}
        </button>
      </div>
    );
  }

  const messages = {
    ok: textes.merci,
    invalide: textes.invalide,
    trop: textes.trop,
    erreur: textes.erreur,
  };

  return (
    <section
      aria-labelledby="titre-signalement"
      className="mt-12 rounded-xl border border-[#E5DCC8] bg-white p-5"
    >
      <h2 id="titre-signalement" className="text-xl font-semibold text-[#0F3D2E]">
        {textes.titre}
      </h2>
      <p className="mt-1 text-sm text-[#4F5A54]">{textes.aide}</p>

      <form onSubmit={envoyer} className="mt-4 grid gap-3">
        <label className="grid gap-1 text-sm font-medium">
          {textes.message}
          <textarea
            name="message"
            rows={4}
            maxLength={2000}
            required
            className="rounded-lg border border-[#CFC3A6] p-3 font-normal"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium">
          {textes.email}
          <input
            type="email"
            name="email"
            maxLength={254}
            autoComplete="email"
            className="rounded-lg border border-[#CFC3A6] p-3 font-normal"
          />
        </label>

        <div className="hidden" aria-hidden="true">
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={statut === 'envoi'}
            className="rounded-lg bg-[#0F3D2E] px-5 py-2 font-semibold text-white disabled:opacity-60"
          >
            {statut === 'envoi' ? textes.envoi : textes.envoyer}
          </button>
          <button
            type="button"
            onClick={() => setOuvert(false)}
            className="text-sm text-[#4F5A54]"
          >
            {textes.fermer}
          </button>
        </div>

        <p role="status" className="text-sm font-medium text-[#1D2B24]">
          {messages[statut]}
        </p>
      </form>
    </section>
  );
}