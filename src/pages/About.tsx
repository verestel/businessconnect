import { Link } from 'react-router-dom';
import { Map, MessageCircle, Handshake, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col space-y-16 max-w-5xl mx-auto">
      {/* Hero */}
      <section className="bg-blue-600 text-white rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Über BusinessConnect</h1>
          <p className="text-lg md:text-xl text-blue-100">
            Wir glauben: Der beste Job ist oft näher, als man denkt. BusinessConnect zeigt dir
            Ausbildungsplätze, Praktika und Jobs direkt auf der Karte deiner Stadt.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </section>

      {/* Mission */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl font-bold text-gray-900">Unsere Mission</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Bewerbungen sind kompliziert, unpersönlich und oft abschreckend – gerade für
          Schülerinnen und Schüler, die zum ersten Mal in die Arbeitswelt schnuppern.
          BusinessConnect ersetzt Bewerbungsmappen durch echte Begegnungen: Du siehst, welche
          Unternehmen in deiner Nachbarschaft sind, was sie machen und wen sie suchen – und
          nimmst direkt Kontakt auf.
        </p>
      </section>

      {/* So funktioniert's */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">So funktioniert's</h2>
          <p className="text-gray-500 mt-2">In drei Schritten zum ersten Kontakt.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center text-blue-600 mb-6 mx-auto">
              <Map size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">1. Entdecken</h3>
            <p className="text-gray-600 leading-relaxed">
              Öffne die Karte oder die Unternehmensliste und finde Betriebe in deiner Umgebung –
              gefiltert nach Branche.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center text-green-600 mb-6 mx-auto">
              <MessageCircle size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">2. Kennenlernen</h3>
            <p className="text-gray-600 leading-relaxed">
              Schau dir das Profil an: offene Stellen, Team, Einblicke in den Arbeitsalltag.
              Ganz ohne Anschreiben.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center text-purple-600 mb-6 mx-auto">
              <Handshake size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">3. Verbinden</h3>
            <p className="text-gray-600 leading-relaxed">
              Vereinbare ein Praktikum oder ein erstes Gespräch – unkompliziert und auf
              Augenhöhe.
            </p>
          </div>
        </div>
      </section>

      {/* Für Unternehmen */}
      <section className="bg-gray-900 text-white rounded-3xl p-10 md:p-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Du bist ein Unternehmen?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Zeig dem Nachwuchs in deiner Region, wer du bist. Mit einem Profil auf
          BusinessConnect erreichst du junge Talente dort, wo sie suchen: direkt vor der
          Haustür.
        </p>
        <Link
          to="/companies"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition-colors inline-flex items-center"
        >
          <span>Unternehmen ansehen</span>
          <ArrowRight className="ml-2" size={20} />
        </Link>
      </section>
    </div>
  );
};

export default About;
