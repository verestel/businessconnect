import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { companies } from '../data/mockData';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapPin } from 'lucide-react';
import IndustryFilter from '../components/IndustryFilter';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Marker-Icons lokal bündeln statt vom CDN zu laden
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const CONSENT_KEY = 'bc-map-consent';

const MapView = () => {
  const [industry, setIndustry] = useState<string | null>(null);
  const [consent, setConsent] = useState(() => localStorage.getItem(CONSENT_KEY) === 'true');

  const acceptConsent = () => {
    localStorage.setItem(CONSENT_KEY, 'true');
    setConsent(true);
  };

  const filtered = industry === null ? companies : companies.filter((c) => c.industry === industry);

  return (
    <div className="flex flex-col h-full space-y-4">
      <h1 className="text-3xl font-bold text-gray-800">Unternehmen in deiner Nähe</h1>
      <p className="text-gray-600">Finde Ausbildungsplätze und Jobs direkt auf der Karte.</p>

      <IndustryFilter selected={industry} onSelect={setIndustry} />

      <div className="flex-grow rounded-2xl overflow-hidden shadow-lg border border-gray-200 relative z-0">
        {!consent ? (
          <div
            className="flex flex-col items-center justify-center text-center bg-gray-100 px-6"
            style={{ height: '600px' }}
          >
            <MapPin className="text-blue-500 mb-4" size={48} />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Karte laden?</h2>
            <p className="text-gray-600 max-w-md mb-6">
              Die Karte wird von OpenStreetMap bereitgestellt. Erst wenn du zustimmst, wird
              eine Verbindung zu deren Servern aufgebaut und dabei deine IP-Adresse
              übertragen. Details in der{' '}
              <Link to="/datenschutz" className="text-blue-600 hover:underline">
                Datenschutzerklärung
              </Link>
              .
            </p>
            <button
              onClick={acceptConsent}
              className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-colors shadow-lg"
            >
              Karte laden
            </button>
          </div>
        ) : (
          <MapContainer
            center={[48.3984, 9.9915]} // Center on Ulm
            zoom={13}
            style={{ height: '600px', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map((company) => (
              <Marker key={company.id} position={[company.lat, company.lng]}>
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <h3 className="font-bold text-lg mb-1 text-gray-900">{company.name}</h3>
                    <div className="mb-2">
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                        {company.industry}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{company.description}</p>
                    <Link
                      to={`/company/${company.id}`}
                      className="block text-center bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                    >
                      Profil ansehen
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
    </div>
  );
};

export default MapView;
