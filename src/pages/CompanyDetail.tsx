import { useParams, Link } from 'react-router-dom';
import { companies } from '../data/mockData';
import { MessageCircle, MapPin, Building, ArrowLeft, Users, Calendar, Globe, Briefcase, GraduationCap } from 'lucide-react';

const CompanyDetail = () => {
  const { id } = useParams();
  const company = companies.find(c => c.id === Number(id));

  if (!company) {
    return (
        <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-700">Unternehmen nicht gefunden</h2>
            <Link to="/map" className="text-blue-600 hover:underline mt-4 inline-block">Zurück zur Karte</Link>
        </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <Link to="/map" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium">
        <ArrowLeft className="mr-2" size={20} />
        Zurück zur Karte
      </Link>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
        {/* Header/Banner Placeholder */}
        <div className="h-64 bg-gradient-to-r from-blue-600 to-indigo-700 flex items-center justify-center relative overflow-hidden">
             {/* Decorative circles */}
             <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
             <div className="absolute bottom-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full translate-x-10 translate-y-10"></div>

             <h1 className="text-4xl md:text-6xl font-bold text-white opacity-20 select-none transform -rotate-6">{company.name}</h1>
        </div>

        <div className="p-8 md:p-12 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{company.name}</h1>
              <div className="flex flex-wrap gap-4 text-gray-600">
                <span className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                    <Building size={16} className="mr-2 text-blue-500" /> {company.industry}
                </span>
                <span className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                    <MapPin size={16} className="mr-2 text-red-500" /> {company.address}
                </span>
              </div>
            </div>
            <button
              disabled
              title="Der Chat ist demnächst verfügbar"
              className="bg-gray-200 text-gray-500 px-8 py-3 rounded-full flex items-center space-x-2 font-bold cursor-not-allowed"
            >
              <MessageCircle size={20} />
              <span>Chat demnächst verfügbar</span>
            </button>
          </div>

          {/* Fakten */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-2xl p-5 flex items-center space-x-3">
              <Users className="text-blue-500 shrink-0" size={24} />
              <div>
                <p className="text-sm text-gray-500">Mitarbeitende</p>
                <p className="font-bold text-gray-900">{company.employees}</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 flex items-center space-x-3">
              <Calendar className="text-blue-500 shrink-0" size={24} />
              <div>
                <p className="text-sm text-gray-500">Gegründet</p>
                <p className="font-bold text-gray-900">{company.founded}</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 flex items-center space-x-3">
              <Globe className="text-blue-500 shrink-0" size={24} />
              <div className="min-w-0">
                <p className="text-sm text-gray-500">Website</p>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-600 hover:underline break-all"
                >
                  {company.website.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Über uns</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {company.description} Wir sind ein führendes Unternehmen in der Region und suchen motivierte Talente.
              Bei uns hast du die Möglichkeit, dich weiterzuentwickeln und an spannenden Projekten zu arbeiten.
              Unser Team ist jung, dynamisch und freut sich auf deine Unterstützung.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Offene Stellen</h2>
            <div className="space-y-3">
              {company.openPositions.map((position) => (
                <div
                  key={position}
                  className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex items-center space-x-4 hover:shadow-md transition-shadow"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Briefcase size={22} />
                  </div>
                  <p className="font-semibold text-blue-900">{position}</p>
                </div>
              ))}
              {company.offersInternship && (
                <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 flex items-center space-x-4 hover:shadow-md transition-shadow">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center text-purple-600 shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-purple-900">Schülerpraktikum möglich</p>
                    <p className="text-purple-800/70 text-sm">Schnuppere rein und lerne den Betrieb kennen.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;
