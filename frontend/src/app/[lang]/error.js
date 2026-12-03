'use client';

export default function ErreurPage() {
  return (
    <main className="min-h-[60vh] bg-[#FBF6EC] px-6 py-20 text-center text-[#1D2B24]">
      <h1 className="text-3xl font-bold text-[#0F3D2E]">
        Contenu momentanément indisponible
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[#4F5A54]">
        Nous n’avons pas pu charger cette page. Réessayez dans un instant.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 rounded-lg bg-[#0F3D2E] px-6 py-3 font-semibold text-white"
      >
        Réessayer
      </button>
    </main>
  );
}