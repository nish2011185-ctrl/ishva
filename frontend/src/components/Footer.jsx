import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-navy-900 to-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/la2rb6nb_WhatsApp%20Image%202026-01-24%20at%2019.09.28.jpeg" 
              alt="ISHVA Chit Fund" 
              className="h-20 w-auto mb-6"
            />
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              Your trusted partner for secure and transparent chit fund services. ISHVA Chit Fund Private Limited - Building financial futures together with ethical practices and customer-first approach.
            </p>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <p className="text-orange font-bold text-sm mb-3 uppercase tracking-wide">Primary Contact</p>
              <a href="tel:+919246350903" className="text-3xl font-bold hover:text-orange transition-colors duration-300 block mb-2">
                +91 9246350903
              </a>
              <p className="text-gray-400 text-sm">Available Mon-Sat, 9 AM - 6 PM</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Services
                </a>
              </li>
              <li>
                <a href="#directors" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Directors
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group">
                  <span className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-orange mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 font-semibold">+91 9246350903 (Primary)</p>
                  <p className="text-gray-400 text-sm">+91 9246350902 (Alternate)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={20} className="text-orange mt-1 flex-shrink-0" />
                <a href="mailto:ishvachitfund@gmail.com" className="text-gray-300 hover:text-orange transition-colors duration-300 break-all">
                  ishvachitfund@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-orange mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Mon - Sat</p>
                  <p className="text-gray-400 text-sm">9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-8 border-t border-white/10">
          <div className="bg-orange/10 border-l-4 border-orange p-6 rounded-xl mb-8">
            <p className="text-base text-white leading-relaxed">
              <strong className="text-orange text-lg">Disclaimer:</strong> ISHVA Chit Fund Private Limited operates in accordance with applicable laws and regulations. All chit fund plans are subject to terms and conditions. Please read all documents carefully before joining. Past performance is not indicative of future results. We are committed to transparency and ethical business practices.
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-base font-semibold">
              © {currentYear} <span className="text-white font-bold">ISHVA Chit Fund Private Limited</span>. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Designed for trust, transparency, and financial growth
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;