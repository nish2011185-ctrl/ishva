import React from 'react';
import { Shield, Users, TrendingUp, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trusted & Secure',
      description: 'Your financial security is our top priority with transparent operations'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Building lasting relationships with thousands of satisfied members'
    },
    {
      icon: TrendingUp,
      title: 'Financial Growth',
      description: 'Proven track record of helping members achieve their financial goals'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering exceptional service and ethical practices'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-600">ISHVA Chit Fund</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            ISHVA Chit Fund is a trusted name in financial services, dedicated to providing secure and transparent chit fund solutions. With years of experience and a commitment to ethical practices, we help individuals and families achieve their financial aspirations through reliable and well-structured chit fund plans.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                  <Icon className="text-orange-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="mt-16 bg-white p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-orange-600 mb-4 text-center">Our Mission</h3>
          <p className="text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            To empower individuals and families by providing accessible, transparent, and secure chit fund services that foster financial growth and stability. We are committed to building trust through ethical practices, exceptional service, and a customer-first approach.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;