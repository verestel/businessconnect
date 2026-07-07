import { Link } from 'react-router-dom';
import { Menu, X, Globe, User } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center space-x-2">
          <Globe className="text-blue-600" size={32} />
          <span className="text-gray-900">Business<span className="text-blue-600">Connect</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Startseite</Link>
          <Link to="/map" className="text-gray-600 hover:text-blue-600 transition-colors">Karte</Link>
          <Link to="/companies" className="text-gray-600 hover:text-blue-600 transition-colors">Unternehmen</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">Über uns</Link>
          <button
            disabled
            title="Login ist demnächst verfügbar"
            className="bg-gray-200 text-gray-500 px-4 py-2 rounded-full flex items-center space-x-2 cursor-not-allowed"
          >
            <User size={18} />
            <span>Login</span>
            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Demnächst</span>
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600 hover:text-blue-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full left-0 top-full pb-4">
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <Link to="/" className="text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100" onClick={() => setIsOpen(false)}>Startseite</Link>
            <Link to="/map" className="text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100" onClick={() => setIsOpen(false)}>Karte</Link>
            <Link to="/companies" className="text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100" onClick={() => setIsOpen(false)}>Unternehmen</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 py-2 border-b border-gray-100" onClick={() => setIsOpen(false)}>Über uns</Link>
            <button
              disabled
              title="Login ist demnächst verfügbar"
              className="bg-gray-200 text-gray-500 w-full py-2 rounded-lg flex justify-center items-center space-x-2 cursor-not-allowed"
            >
              <User size={18} />
              <span>Login</span>
              <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Demnächst</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
