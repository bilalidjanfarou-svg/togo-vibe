'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LANGUES = ['fr', 'en'];

export default function SelecteurLangue({ langue }) {
  const pathname = usePathname();
  const reste = pathname.replace(/^\/(fr|en)/, '');

  return (
    <div className="flex gap-1 text-sm font-semibold">
      {LANGUES.map((l) => (
        <Link
          key={l}
          href={`/${l}${reste}`}
          hrefLang={l}
          aria-current={l === langue ? 'true' : undefined}
          className={`rounded px-2 py-1 ${
            l === langue ? 'bg-[#0F3D2E] text-white' : 'text-[#0F3D2E]'
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}