import React from 'react';
import { Briefcase } from 'lucide-react';

const Directors = () => {
  const directors = [
    {
      name: 'Vijay Kumar Agarwal',
      role: 'Director',
      designation: 'Main Director',
      description: 'Dedicated leader focused on ethical business practices and fostering long-term client relationships',
      image: 'https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/36mpqbsr_2.jpg'
    },
    {
      name: 'Pavan Kumar Agarwal',
      role: 'Director',
      designation: 'Co-Director',
      description: 'Experienced financial professional with a strong commitment to transparency and customer satisfaction',
      image: 'https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/ow1cb9mr_3.jpg'
    }
  ];

  return (
    <section id="directors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-navy-50 text-navy rounded-full text-sm font-semibold border border-navy-200">
              Leadership
            </span>
          </div>
          <h2 className="text-5xl font-bold text-navy mb-6">
            Our <span className="text-orange">Directors</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Meet the leadership behind ISHVA Chit Fund, committed to excellence and ethical financial services.
          </p>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {directors.map((director, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-10 text-center border transform hover:-translate-y-2 ${
                index === 0 ? 'border-2 border-orange' : 'border border-gray-100'
              }`}
            >
              {index === 0 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Main Director
                  </span>
                </div>
              )}
              <div className="relative inline-block mb-8">
                <div className={`w-40 h-40 rounded-full overflow-hidden shadow-xl group-hover:scale-110 transition-transform duration-300 ${
                  index === 0 ? 'border-4 border-orange' : 'border-4 border-gray-300'
                }`}>
                  <img 
                    src={director.image} 
                    alt={director.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`absolute -bottom-2 -right-2 w-14 h-14 rounded-full flex items-center justify-center shadow-lg ${
                  index === 0 ? 'bg-gradient-to-br from-orange-500 to-orange-600' : 'bg-gradient-to-br from-gray-400 to-gray-500'
                }`}>
                  <Briefcase className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-navy mb-2">{director.name}</h3>
              <div className="inline-flex items-center justify-center px-4 py-2 bg-orange-50 rounded-full mb-6">
                <Briefcase size={16} className="mr-2 text-orange" />
                <span className="font-semibold text-orange text-sm uppercase tracking-wide">{director.role}</span>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{director.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directors;