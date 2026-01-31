import React from 'react';
import { IndianRupee, Calendar, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.1,
        ease: "easeOut"
      }
    })
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        delay: i * 0.1
      }
    })
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: "8rem",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const popularBadgeVariants = {
    initial: { scale: 0, rotate: -10 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 300, damping: 15 }
    }
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div 
            className="inline-block mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span 
              className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300"
              whileHover={{ scale: 1.05 }}
            >
              Our Services
            </motion.span>
          </motion.div>
          <motion.h2 
            className="text-5xl font-bold text-navy mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Chit Fund Plans
          </motion.h2>
          <motion.div 
            className="h-1.5 bg-navy mx-auto mb-8 rounded-full"
            variants={lineVariants}
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Choose from our range of chit fund plans designed to meet your financial needs. All plans run for 20 months with secure and transparent operations.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className={`relative bg-white rounded-2xl p-8 group ${
                  service.popular
                    ? 'border-2 border-orange shadow-2xl scale-105 z-10'
                    : 'border border-gray-200 shadow-lg'
                }`}
                custom={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
                  borderColor: "#f97316"
                }}
                transition={{ duration: 0.3 }}
              >
                {service.popular && (
                  <motion.div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    variants={popularBadgeVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <motion.span 
                      className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg"
                      animate={{ 
                        boxShadow: [
                          "0 4px 15px rgba(249, 115, 22, 0.4)",
                          "0 4px 25px rgba(249, 115, 22, 0.6)",
                          "0 4px 15px rgba(249, 115, 22, 0.4)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Most Popular
                    </motion.span>
                  </motion.div>
                )}
                
                <motion.div 
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                    service.popular 
                      ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
                      : 'bg-gradient-to-br from-orange-100 to-orange-50'
                  }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon className={service.popular ? 'text-white' : 'text-orange'} size={32} />
                </motion.div>

                <motion.h3 
                  className="text-2xl font-bold text-navy mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  {service.title}
                </motion.h3>

                <div className="mb-6">
                  <motion.p 
                    className="text-4xl font-bold text-orange mb-2"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05, type: "spring" }}
                  >
                    {service.amount}
                  </motion.p>
                  <motion.p 
                    className="text-gray-600 flex items-center"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    <Calendar size={18} className="mr-2 text-orange" />
                    {service.duration}
                  </motion.p>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-start text-gray-700"
                      custom={idx}
                      variants={featureVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1, type: "spring" }}
                      >
                        <CheckCircle size={18} className="text-orange mr-3 mt-0.5 flex-shrink-0" />
                      </motion.div>
                      <span className="leading-relaxed">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="mt-20 text-center bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-12 shadow-2xl overflow-hidden relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated background elements */}
          <motion.div 
            className="absolute top-0 left-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"
            animate={{ 
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-0 right-0 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl"
            animate={{ 
              x: [0, -30, 0],
              y: [0, -50, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.h3 
            className="text-3xl font-bold text-white mb-4 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Ready to Start Your Financial Journey?
          </motion.h3>
          <motion.p 
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto relative z-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Contact us today for a secure and trusted chit fund plan tailored to your needs.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.a
              href="tel:+919246350903"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Call Now: +91 9246350903
            </motion.a>
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-bold rounded-xl"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 255, 255, 0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
