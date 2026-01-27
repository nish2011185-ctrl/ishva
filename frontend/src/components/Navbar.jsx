import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Services', to: 'services' },
    { name: 'Directors', to: 'directors' },
    { name: 'FAQ', to: 'faq' },
    { name: 'Contact', to: 'contact' }
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo with Business Name */}
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-xl shadow-md">
              <img 
                src="https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/la2rb6nb_WhatsApp%20Image%202026-01-24%20at%2019.09.28.jpeg" 
                alt="ISHVA Chit Fund" 
                className="h-16 w-auto"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-navy leading-tight tracking-wide">ISHVA CHIT FUND</h1>
              <p className="text-sm font-semibold text-gray-600">Private Limited</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-80}
                className="text-navy hover:text-orange cursor-pointer font-medium transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-navy hover:text-orange focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-navy hover:text-orange hover:bg-orange-50 rounded-md cursor-pointer font-medium transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;