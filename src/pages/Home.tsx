import { Link } from 'react-router-dom';
import { Map, Search, ArrowRight, Building, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col space-y-16">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Deine Karriere beginnt auf der Karte.
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Entdecke Ausbildungsplätze und Jobs in deiner direkten Umgebung. 
            Visuell, einfach und ohne komplizierte Bewerbungsmappen.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-6">
            <Link to="/map" className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-transform transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg">
              <Map size={20} />
              <span>Karte öffnen</span>
            </Link>
            <Link to="/companies" className="bg-blue-700 text-white font-semibold px-8 py-4 rounded-full hover:bg-blue-800 transition-transform transform hover:scale-105 flex items-center justify-center space-x-2 border border-blue-500">
              <Building size={20} />
              <span>Unternehmen listen</span>
            </Link>
          </div>
        </div>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </section>

      {/* Feature Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Warum BusinessConnect?</h2>
          <p className="text-gray-500 mt-2">Die moderne Art, Arbeitgeber zu finden.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center text-blue-600 mb-6">
              <Map size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Geo-basierte Suche</h3>
            <p className="text-gray-600 leading-relaxed">
              Sieh sofort, welche Unternehmen in deiner Nachbarschaft sind. Filter nach Branche, Ausbildung oder Praktikum.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center text-green-600 mb-6">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Direkter Kontakt</h3>
            <p className="text-gray-600 leading-relaxed">
              Chatte direkt mit Unternehmen. Keine formalen Anschreiben, sondern echte Gespräche auf Augenhöhe.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center text-purple-600 mb-6">
              <Search size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Visuelle Einblicke</h3>
            <p className="text-gray-600 leading-relaxed">
              Schau dir Videos und Fotos vom Arbeitsplatz an, bevor du dich bewirbst. Echtes Employer Branding.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white rounded-3xl p-12 md:p-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Bereit, deine Zukunft zu finden?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Registriere dich jetzt kostenlos und entdecke hunderte Unternehmen in deiner Region.
        </p>
        <Link to="/companies" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition-colors inline-flex items-center">
          <span>Jetzt starten</span>
          <ArrowRight className="ml-2" size={20} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
