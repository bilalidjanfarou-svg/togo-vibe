'use client';

import dynamic from 'next/dynamic';

const CarteLieux = dynamic(() => import('./CarteLieux'), {
  ssr: false,
  loading: () => <p className="p-6">…</p>,
});

export default function CarteLieuxClient({ lieux, langue, voirFiche }) {
  return <CarteLieux lieux={lieux} langue={langue} voirFiche={voirFiche} />;
}