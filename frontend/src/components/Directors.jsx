import React from 'react';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 80, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.5,
        type: "spring",
        stiffness: 300
      }
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: "8rem",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const floatVariants = {
    animate: {
      y: [-5, 5, -5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="directors" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div 
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span 
              className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300"
              whileHover={{ scale: 1.05, backgroundColor: "#f5f5f5" }}
            >
              Leadership
            </motion.span>
          </motion.div>
          
          <motion.h2 
            className="text-5xl font-bold text-navy mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our Directors
          </motion.h2>
          
          <motion.div 
            className="h-1.5 bg-navy mx-auto mb-8 rounded-full"
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
          />
          
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Meet the leadership behind ISHVA Chit Fund Private Limited, committed to excellence and ethical financial services.
          </motion.p>
        </motion.div>

        {/* Directors Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {directors.map((director, index) => (
            <motion.div
              key={index}
              className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl p-10 text-center border border-gray-100"
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
                borderColor: "#fdba74"
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="relative inline-block mb-8"
                variants={floatVariants}
                animate="animate"
              >
                <motion.div 
                  className="w-40 h-40 rounded-full overflow-hidden border-4 border-orange shadow-xl"
                  variants={imageVariants}
                  whileHover={{ scale: 1.1, borderWidth: "6px" }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img 
                    src={director.image} 
                    alt={director.name}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.3 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                  />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-2 -right-2 w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg"
                  variants={badgeVariants}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <Briefcase className="text-white" size={24} />
                </motion.div>
              </motion.div>

              <motion.h3 
                className="text-2xl font-bold text-navy mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {director.name}
              </motion.h3>

              <motion.div 
                className="inline-flex items-center justify-center px-4 py-2 bg-orange-50 rounded-full mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05, backgroundColor: "#fed7aa" }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Briefcase size={16} className="mr-2 text-orange" />
                </motion.div>
                <span className="font-semibold text-orange text-sm uppercase tracking-wide">{director.role}</span>
              </motion.div>

              <motion.p 
                className="text-gray-700 leading-relaxed text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {director.description}
              </motion.p>

              {/* Decorative animated elements */}
              <motion.div
                className="absolute top-4 right-4 w-20 h-20 bg-orange-100 rounded-full opacity-0 group-hover:opacity-30 blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Directors;
