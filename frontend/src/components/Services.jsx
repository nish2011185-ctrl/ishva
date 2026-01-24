import React from 'react';
import { IndianRupee, Calendar, Users, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: IndianRupee,
      title: '₹5 Lakhs Chit Fund',
      amount: '₹5,00,000',
      duration: '20 Months',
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
      features: [
        'High-value investment',
        'Premium service benefits',
        'Dedicated relationship manager',
        'Fast disbursement process'
      ]
    },
    {
      icon: IndianRupee,
      title: '₹1 Crore Chit Fund',
      amount: '₹1,00,00,000',
      duration: '20 Months',
      features: [
        'Maximum investment tier',
        'Exclusive benefits package',
        'VIP customer service',
        'Comprehensive financial advisory'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Services</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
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
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-orange-600 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 rounded-full mb-4 group-hover:bg-orange-600 transition-colors duration-300">
                  <Icon className="text-orange-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <div className="mb-4">
                  <p className="text-3xl font-bold text-orange-600">{service.amount}</p>
                  <p className="text-gray-600 flex items-center mt-2">
                    <Calendar size={16} className="mr-2" />
                    {service.duration}
                  </p>
                </div>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700 text-sm">
                      <CheckCircle size={16} className="text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700 mb-6">
            Contact us today for a secure and trusted chit fund plan.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Join Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;