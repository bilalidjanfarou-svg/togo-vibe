'use client';

import Link from 'next/link';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function CarteLieux({ lieux, langue }) {
  return (
    <MapContainer
      center={[8.6, 1.0]}
      zoom={7}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; contributeurs <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {lieux.map((lieu) => (
        <CircleMarker
          key={lieu.id}
          center={[lieu.latitude, lieu.longitude]}
          radius={9}
          pathOptions={{ color: '#0F3D2E', fillColor: '#A9402B', fillOpacity: 0.9 }}
        >
          <Popup>
            {lieu.image && (
              <img
                src={lieu.image}
                alt=""
                style={{ width: 160, borderRadius: 8, marginBottom: 6 }}
              />
            )}
            <strong>{lieu.nom}</strong>
            <br />
            {lieu.categorie_label} · {lieu.region_nom}
            <br />
            <Link href={`/${langue}/lieux/${lieu.slug}`}>Voir la fiche</Link>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}