import React from 'react';
import { Shield, Users, TrendingUp, Award } from 'lucide-react';
import { motion } from 'framer-motion';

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: i * 0.1,
        ease: "easeOut"
      }
    })
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 200, damping: 15 }
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: "8rem",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div className="inline-block mb-4" variants={itemVariants}>
            <motion.span 
              className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300"
              whileHover={{ scale: 1.05, backgroundColor: "#f5f5f5" }}
            >
              Who We Are
            </motion.span>
          </motion.div>
          <motion.h2 
            className="text-5xl font-bold text-navy mb-6"
            variants={itemVariants}
          >
            About ISHVA Chit Fund Private Limited
          </motion.h2>
          <motion.div 
            className="h-1.5 bg-navy mx-auto mb-8 rounded-full"
            variants={lineVariants}
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            ISHVA Chit Fund Private Limited is a trusted name in financial services, dedicated to providing secure and transparent chit fund solutions. With years of experience and a commitment to ethical practices, we help individuals and families achieve their financial aspirations through reliable and well-structured chit fund plans.
          </motion.p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg text-center border border-gray-100 cursor-pointer"
                custom={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
                  borderColor: "#fdba74"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl mb-6"
                  variants={iconVariants}
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: 5,
                    backgroundColor: "#fed7aa"
                  }}
                >
                  <Icon className="text-orange" size={36} />
                </motion.div>
                <motion.h3 
                  className="text-xl font-bold text-navy mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mission Statement */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-navy-500/5 to-orange-500/5 rounded-3xl"
            initial={{ rotate: 0 }}
            whileInView={{ rotate: -1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.div 
            className="relative bg-white p-12 rounded-3xl shadow-xl border border-gray-100"
            whileHover={{ boxShadow: "0 30px 60px rgba(0,0,0,0.1)" }}
          >
            <div className="text-center max-w-4xl mx-auto">
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl mb-6"
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Award className="text-orange" size={32} />
              </motion.div>
              <motion.h3 
                className="text-3xl font-bold text-navy mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Our Mission
              </motion.h3>
              <motion.p 
                className="text-gray-700 text-lg leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                To empower individuals and families by providing accessible, transparent, and secure chit fund services that foster financial growth and stability. We are committed to building trust through ethical practices, exceptional service, and a customer-first approach.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
