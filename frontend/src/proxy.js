import { NextResponse } from 'next/server';

const LANGUES = ['fr', 'en'];
const LANGUE_PAR_DEFAUT = 'fr';

function choisirLangue(request) {
  const accept = request.headers.get('accept-language') ?? '';
  for (const partie of accept.split(',')) {
    const code = partie.trim().slice(0, 2).toLowerCase();
    if (LANGUES.includes(code)) return code;
  }
  return LANGUE_PAR_DEFAUT;
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const aUneLangue = LANGUES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (aUneLangue) return;

  request.nextUrl.pathname = `/${choisirLangue(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};