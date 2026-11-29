export default function Footer() {
  return (
    <footer className="border-t border-[#E5DCC8] bg-[#FBF6EC]">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-[#4F5A54]">
        <p className="font-semibold text-[#0F3D2E]">Togo Vibe</p>
        <p className="mt-1">
          Explorer le Togo, lieu par lieu. Les contenus marqués « À valider »
          sont en cours de vérification avec des sources locales.
        </p>
        <p className="mt-1">Fond de carte © contributeurs OpenStreetMap.</p>
      </div>
    </footer>
  );
}