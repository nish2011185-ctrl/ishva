import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Animation variants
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="inline-block" variants={itemVariants}>
              <motion.span 
                className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300"
                whileHover={{ scale: 1.05, backgroundColor: "#f0f0f0" }}
              >
                Trusted Financial Partner
              </motion.span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl font-bold text-navy leading-tight"
              variants={itemVariants}
            >
              Trusted Chit Fund Services from ₹5 Lakhs to ₹1 Crore
            </motion.h1>

            <motion.p 
              className="text-xl text-gray-600 leading-relaxed"
              variants={itemVariants}
            >
              Secure, transparent, and reliable chit fund plans designed for your financial growth. Join thousands of satisfied members across India.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <motion.a
                href="tel:+919246350903"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg"
                variants={buttonHoverVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Phone className="mr-2" size={22} />
                </motion.div>
                Call Now: +91 9246350903
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-semibold rounded-xl border-2 border-navy shadow-md"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#0a1628",
                  color: "#ffffff",
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="mr-2" size={22} />
                Get Started
              </motion.a>
            </motion.div>

            <motion.div 
              className="pt-6 border-t border-gray-200"
              variants={itemVariants}
            >
              <motion.p 
                className="text-sm text-gray-500 mb-3 uppercase tracking-wide font-semibold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
              >
                Contact Us
              </motion.p>
              <div className="flex flex-col gap-2">
                <motion.div 
                  className="flex items-center space-x-3"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div 
                    className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center"
                    variants={pulseVariants}
                    animate="animate"
                  >
                    <Phone size={18} className="text-orange" />
                  </motion.div>
                  <div>
                    <p className="text-navy font-bold text-lg">+91 9246350903</p>
                    <p className="text-sm text-gray-500">Primary Contact</p>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex items-center space-x-3 ml-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <Phone size={16} className="text-gray-400" />
                  <span className="text-gray-600 text-sm">+91 9246350902 (Alternate)</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative"
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-navy-500/20 rounded-3xl"
              initial={{ rotate: 0, scale: 0.9 }}
              animate={{ rotate: 3, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.div 
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              variants={imageVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <motion.img
                src="https://images.pexels.com/photos/8730909/pexels-photo-8730909.jpeg"
                alt="Professional Financial Services"
                className="w-full h-[500px] object-cover"
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent"></div>
            </motion.div>

            {/* Stats Overlay */}
            <motion.div 
              className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl border-l-4 border-orange"
              variants={floatingVariants}
              animate="animate"
              initial={{ opacity: 0, x: -50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}
            >
              <motion.p 
                className="text-4xl font-bold text-orange mb-1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
              >
                20 Months
              </motion.p>
              <p className="text-navy font-semibold text-lg">Duration Period</p>
              <p className="text-gray-500 text-sm mt-2">Trusted by 1000+ members</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
