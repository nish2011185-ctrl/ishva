import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Trusted Chit Fund Services from <span className="text-orange-600">₹5 Lakhs to ₹1 Crore</span>
            </h1>
            <p className="text-lg text-gray-600">
              Secure, transparent, and reliable chit fund plans designed for your financial growth. Join thousands of satisfied members across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9246350902"
                className="inline-flex items-center justify-center px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors duration-300 shadow-md hover:shadow-lg"
              >
                <Phone className="mr-2" size={20} />
                Call Now
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-orange-600 font-semibold rounded-lg border-2 border-orange-600 hover:bg-orange-50 transition-colors duration-300"
              >
                <Mail className="mr-2" size={20} />
                Contact Us
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-orange-600" />
                <span className="text-gray-700 font-medium">9246350902, 9246350903</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/8730909/pexels-photo-8730909.jpeg"
                alt="Professional Financial Services"
                className="w-full h-[400px] object-cover"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border-t-4 border-orange-600">
              <p className="text-3xl font-bold text-orange-600">20 Months</p>
              <p className="text-gray-600 font-medium">Duration Period</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;