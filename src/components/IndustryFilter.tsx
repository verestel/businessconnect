import { industries } from '../data/mockData';

interface IndustryFilterProps {
  selected: string | null;
  onSelect: (industry: string | null) => void;
}

const IndustryFilter = ({ selected, onSelect }: IndustryFilterProps) => {
  const baseClasses = "px-4 py-2 rounded-full text-sm font-medium transition-colors border";
  const activeClasses = "bg-blue-600 text-white border-blue-600";
  const inactiveClasses = "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600";

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`${baseClasses} ${selected === null ? activeClasses : inactiveClasses}`}
      >
        Alle Branchen
      </button>
      {industries.map((industry) => (
        <button
          key={industry}
          onClick={() => onSelect(industry === selected ? null : industry)}
          className={`${baseClasses} ${selected === industry ? activeClasses : inactiveClasses}`}
        >
          {industry}
        </button>
      ))}
    </div>
  );
};

export default IndustryFilter;
