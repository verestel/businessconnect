import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="text-center py-24 space-y-6">
      <Compass className="mx-auto text-blue-200" size={72} />
      <h1 className="text-5xl font-bold text-gray-900">404</h1>
      <p className="text-gray-600 text-lg max-w-md mx-auto">
        Diese Seite gibt es nicht – aber vielleicht dein zukünftiger Arbeitgeber, gleich um die
        Ecke.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        <Link
          to="/"
          className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-colors"
        >
          Zur Startseite
        </Link>
        <Link
          to="/map"
          className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full border border-blue-200 hover:bg-blue-50 transition-colors"
        >
          Karte öffnen
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
