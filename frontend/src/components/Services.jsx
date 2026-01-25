import React from 'react';
import { IndianRupee, Calendar, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: IndianRupee,
      title: '₹5 Lakhs Chit Fund',
      amount: '₹5,00,000',
      duration: '20 Months',
      popular: false,
      features: [
        'Low monthly contribution',
        'Suitable for small investments',
        'Transparent process',
        'Regular monthly auctions'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹10 Lakhs Chit Fund',
      amount: '₹10,00,000',
      duration: '20 Months',
      popular: true,
      features: [
        'Medium investment option',
        'Flexible payment terms',
        'Secure documentation',
        'Priority customer support'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹25 Lakhs Chit Fund',
      amount: '₹25,00,000',
      duration: '20 Months',
      popular: false,
      features: [
        'High-value investment',
        'Premium service benefits',
        'Dedicated relationship manager',
        'Fast disbursement process'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹30 Lakhs Chit Fund',
      amount: '₹30,00,000',
      duration: '20 Months',
      popular: false,
      features: [
        'Premium investment tier',
        'Exclusive member benefits',
        'Priority auction access',
        'Personalized financial advisory'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹50 Lakhs Chit Fund',
      amount: '₹50,00,000',
      duration: '20 Months',
      popular: false,
      features: [
        'Elite investment option',
        'VIP service package',
        'Dedicated account manager',
        'Premium financial consultation'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹1 Crore Chit Fund',
      amount: '₹1,00,00,000',
      duration: '20 Months',
      popular: false,
      features: [
        'Maximum investment tier',
        'Exclusive benefits package',
        'White-glove customer service',
        'Comprehensive wealth advisory'
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-orange-50 text-orange rounded-full text-sm font-semibold border border-orange-200">
              Our Services
            </span>
          </div>
          <h2 className="text-5xl font-bold text-navy mb-6">
            Chit Fund <span className="text-orange">Plans</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Choose from our range of chit fund plans designed to meet your financial needs. All plans run for 20 months with secure and transparent operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 transition-all duration-300 group ${
                  service.popular
                    ? 'border-2 border-orange shadow-2xl transform scale-105'
                    : 'border border-gray-200 shadow-lg hover:shadow-2xl hover:border-orange hover:-translate-y-2'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300 ${
                  service.popular 
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
                    : 'bg-gradient-to-br from-orange-100 to-orange-50 group-hover:from-orange-500 group-hover:to-orange-600'
                }`}>
                  <Icon className={`transition-colors duration-300 ${
                    service.popular ? 'text-white' : 'text-orange group-hover:text-white'
                  }`} size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                <div className="mb-6">
                  <p className="text-4xl font-bold text-orange mb-2">{service.amount}</p>
                  <p className="text-gray-600 flex items-center">
                    <Calendar size={18} className="mr-2 text-orange" />
                    {service.duration}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <CheckCircle size={18} className="text-orange mr-3 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-12 shadow-2xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Financial Journey?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact us today for a secure and trusted chit fund plan tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919246350903"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Call Now: +91 9246350903
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-bold rounded-xl hover:bg-gray-100 transition-all duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-orange-50 text-orange rounded-full text-sm font-semibold border border-orange-200">
              Our Services
            </span>
          </div>
          <h2 className="text-5xl font-bold text-navy mb-6">
            Chit Fund <span className="text-orange">Plans</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Choose from our range of chit fund plans designed to meet your financial needs. All plans run for 20 months with secure and transparent operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 transition-all duration-300 group ${
                  service.popular
                    ? 'border-2 border-orange shadow-2xl transform scale-105'
                    : 'border border-gray-200 shadow-lg hover:shadow-2xl hover:border-orange hover:-translate-y-2'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300 ${
                  service.popular 
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
                    : 'bg-gradient-to-br from-orange-100 to-orange-50 group-hover:from-orange-500 group-hover:to-orange-600'
                }`}>
                  <Icon className={`transition-colors duration-300 ${
                    service.popular ? 'text-white' : 'text-orange group-hover:text-white'
                  }`} size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                <div className="mb-6">
                  <p className="text-4xl font-bold text-orange mb-2">{service.amount}</p>
                  <p className="text-gray-600 flex items-center">
                    <Calendar size={18} className="mr-2 text-orange" />
                    {service.duration}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <CheckCircle size={18} className="text-orange mr-3 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-12 shadow-2xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Financial Journey?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact us today for a secure and trusted chit fund plan tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919246350903"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Call Now: +91 9246350903
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-bold rounded-xl hover:bg-gray-100 transition-all duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;