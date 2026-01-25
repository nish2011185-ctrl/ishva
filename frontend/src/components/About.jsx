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
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300">
              Who We Are
            </span>
          </div>
          <h2 className="text-5xl font-bold mb-6">
            <span className="text-navy">About</span> <span className="text-orange">ISHVA</span> <span className="text-navy">Chit Fund</span> <span className="text-orange">Private Limited</span>
          </h2>
          <div className="w-32 h-1.5 bg-orange mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            ISHVA Chit Fund Private Limited is a trusted name in financial services, dedicated to providing secure and transparent chit fund solutions. With years of experience and a commitment to ethical practices, we help individuals and families achieve their financial aspirations through reliable and well-structured chit fund plans.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-orange" size={36} />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-navy-500/5 to-orange-500/5 rounded-3xl transform -rotate-1"></div>
          <div className="relative bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl mb-6">
                <Award className="text-orange" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-navy mb-6">Our Mission</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To empower individuals and families by providing accessible, transparent, and secure chit fund services that foster financial growth and stability. We are committed to building trust through ethical practices, exceptional service, and a customer-first approach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;