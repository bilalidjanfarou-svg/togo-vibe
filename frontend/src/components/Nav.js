import Link from 'next/link';

const LIENS = [
  ['/', 'Accueil'],
  ['/carte', 'Carte'],
  ['/lieux', 'Lieux'],
  ['/pratiques', 'Pratiques'],
  ['/fetes-et-langues', 'Fêtes et langues'],
  ['/arrivee', 'Je viens d’arriver'],
];

export default function Nav() {
  return (
    <header className="border-b border-[#E5DCC8] bg-[#FBF6EC]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-[#0F3D2E]">
          Togo Vibe
        </Link>
        <ul className="flex gap-6 text-sm font-medium text-[#1D2B24]">
          {LIENS.map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}