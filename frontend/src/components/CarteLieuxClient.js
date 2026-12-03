'use client';

import dynamic from 'next/dynamic';

const CarteLieux = dynamic(() => import('./CarteLieux'), {
  ssr: false,
  loading: () => <p className="p-6">Chargement de la carte…</p>,
});

export default function CarteLieuxClient({ lieux, langue }) {
  return <CarteLieux lieux={lieux} langue={langue} />;
}
