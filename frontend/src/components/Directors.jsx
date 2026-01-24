import React from 'react';
import { Briefcase } from 'lucide-react';

const Directors = () => {
  const directors = [
    {
      name: 'Pavan Kumar Agarwal',
      role: 'Director',
      description: 'Experienced financial professional with a strong commitment to transparency and customer satisfaction',
      image: 'https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/ow1cb9mr_3.jpg'
    },
    {
      name: 'Vijay Kumar Agarwal',
      role: 'Director',
      description: 'Dedicated leader focused on ethical business practices and fostering long-term client relationships',
      image: 'https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/36mpqbsr_2.jpg'
    }
  ];

  return (
    <section id="directors" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-4">
            Our <span className="text-orange">Directors</span>
          </h2>
          <div className="w-24 h-1 bg-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Meet the leadership behind ISHVA Chit Fund, committed to excellence and ethical financial services.
          </p>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {directors.map((director, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center"
            >
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full mb-6 overflow-hidden border-4 border-orange">
                <img 
                  src={director.image} 
                  alt={director.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-orange mb-2">{director.name}</h3>
              <div className="flex items-center justify-center text-navy mb-4">
                <Briefcase size={18} className="mr-2" />
                <span className="font-semibold">{director.role}</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{director.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directors;