import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300">
                Trusted Financial Partner
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-navy">Trusted</span> <span className="text-orange">Chit Fund</span> <span className="text-navy">Services from</span>{' '}
              <span className="text-orange">₹5 Lakhs</span> <span className="text-navy">to</span> <span className="text-orange">₹1 Crore</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Secure, transparent, and reliable chit fund plans designed for your financial growth. Join thousands of satisfied members across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919246350903"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <Phone className="mr-2 group-hover:rotate-12 transition-transform duration-300" size={22} />
                Call Now: +91 9246350903
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-semibold rounded-xl border-2 border-navy hover:bg-navy hover:text-white transition-all duration-300 shadow-md"
              >
                <Mail className="mr-2" size={22} />
                Get Started
              </a>
            </div>
            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3 uppercase tracking-wide font-semibold">Contact Us</p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Phone size={18} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-navy font-bold text-lg">+91 9246350903</p>
                    <p className="text-sm text-gray-500">Primary Contact</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 ml-1">
                  <Phone size={16} className="text-gray-400" />
                  <span className="text-gray-600 text-sm">+91 9246350902 (Alternate)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-navy-500/20 rounded-3xl transform rotate-3"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.pexels.com/photos/8730909/pexels-photo-8730909.jpeg"
                alt="Professional Financial Services"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent"></div>
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl border-l-4 border-orange transform hover:scale-105 transition-transform duration-300">
              <p className="text-4xl font-bold text-orange mb-1">20 Months</p>
              <p className="text-navy font-semibold text-lg">Duration Period</p>
              <p className="text-gray-500 text-sm mt-2">Trusted by 1000+ members</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;