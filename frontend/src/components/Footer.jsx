import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t-2 border-orange-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-orange-600 mb-4">ISHVA Chit Fund</h3>
            <p className="text-gray-600 leading-relaxed">
              Your trusted partner for secure and transparent chit fund services. Building financial futures together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-600 hover:text-orange-600 transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-600 hover:text-orange-600 transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-600 hover:text-orange-600 transition-colors duration-300">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-600 hover:text-orange-600 transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-600" />
                <span className="text-gray-600">9246350902, 9246350903</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-600" />
                <span className="text-gray-600">rishvachitfund@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center mb-4">
            <strong>Disclaimer:</strong> ISHVA Chit Fund operates in accordance with applicable laws and regulations. All chit fund plans are subject to terms and conditions. Please read all documents carefully before joining. Past performance is not indicative of future results.
          </p>
          <p className="text-sm text-gray-600 text-center">
            © {currentYear} ISHVA Chit Fund. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;