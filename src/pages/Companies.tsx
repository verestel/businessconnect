import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Building, Briefcase, SearchX } from 'lucide-react';
import { companies } from '../data/mockData';
import IndustryFilter from '../components/IndustryFilter';

const Companies = () => {
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState<string | null>(null);

  const filtered = companies.filter((company) => {
    const matchesIndustry = industry === null || company.industry === industry;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      company.name.toLowerCase().includes(q) ||
      company.description.toLowerCase().includes(q);
    return matchesIndustry && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Unternehmen entdecken</h1>
        <p className="text-gray-600 mt-2">
          {companies.length} Unternehmen aus der Region Ulm suchen Nachwuchs.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nach Name oder Stichwort suchen…"
            className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <IndustryFilter selected={industry} onSelect={setIndustry} />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <SearchX className="mx-auto text-gray-300 mb-4" size={48} />
          <h2 className="text-xl font-bold text-gray-700">Keine Treffer</h2>
          <p className="text-gray-500 mt-2">
            Versuche einen anderen Suchbegriff oder entferne den Branchen-Filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((company) => (
            <Link
              key={company.id}
              to={`/company/${company.id}`}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                  <Building size={24} />
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
                  {company.industry}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{company.name}</h3>
              <p className="text-gray-600 mb-4 flex-grow">{company.description}</p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2 text-red-500 shrink-0" />
                  {company.address}
                </div>
                <div className="flex items-center">
                  <Briefcase size={16} className="mr-2 text-green-600 shrink-0" />
                  {company.openPositions.length}{' '}
                  {company.openPositions.length === 1 ? 'offene Stelle' : 'offene Stellen'}
                  {company.offersInternship && ' · Praktikum möglich'}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Companies;
