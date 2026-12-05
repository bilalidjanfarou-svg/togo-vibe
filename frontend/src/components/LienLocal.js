import Link from 'next/link';
import { lang } from 'next/root-params';

export default async function LienLocal({ href, ...props }) {
  const langue = await lang();
  const chemin = href === '/' ? '' : href;
  return <Link href={`/${langue}${chemin}`} {...props} />;
}