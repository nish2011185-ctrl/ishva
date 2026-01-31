import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    })
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Directors', href: '#directors' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-[#0a1628] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Company Info */}
          <motion.div className="md:col-span-2" variants={itemVariants}>
            <motion.img 
              src="https://customer-assets.emergentagent.com/job_rishva-trusted/artifacts/la2rb6nb_WhatsApp%20Image%202026-01-24%20at%2019.09.28.jpeg" 
              alt="ISHVA Chit Fund" 
              className="h-20 w-auto mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            />
            <motion.p 
              className="text-gray-300 leading-relaxed mb-6 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Your trusted partner for secure and transparent chit fund services. ISHVA Chit Fund Private Limited - Building financial futures together with ethical practices and customer-first approach.
            </motion.p>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20"
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-orange font-bold text-sm mb-3 uppercase tracking-wide">Primary Contact</p>
              <motion.a 
                href="tel:+919246350903" 
                className="text-3xl font-bold hover:text-orange transition-colors duration-300 block mb-2"
                whileHover={{ x: 5 }}
              >
                +91 9246350903
              </motion.a>
              <p className="text-gray-400 text-sm">Available Mon-Sat, 9 AM - 6 PM</p>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              className="text-xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              Quick Links
            </motion.h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  custom={index}
                  variants={linkVariants}
                  initial="hidden"
                  whileInView="visible"
                >
                  <motion.a 
                    href={link.href} 
                    className="text-gray-300 hover:text-orange transition-colors duration-300 flex items-center group"
                    whileHover={{ x: 8 }}
                  >
                    <motion.span 
                      className="w-2 h-2 bg-orange rounded-full mr-3 opacity-0 group-hover:opacity-100"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                    />
                    {link.name}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              className="text-xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              Contact Us
            </motion.h4>
            <div className="space-y-4">
              <motion.div 
                className="flex items-start space-x-3"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <Phone size={20} className="text-orange mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <p className="text-gray-300 font-semibold">+91 9246350903 (Primary)</p>
                  <p className="text-gray-400 text-sm">+91 9246350902 (Alternate)</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start space-x-3"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <Mail size={20} className="text-orange mt-1 flex-shrink-0" />
                </motion.div>
                <motion.a 
                  href="mailto:ishvachitfund@gmail.com" 
                  className="text-gray-300 hover:text-orange transition-colors duration-300 break-all"
                  whileHover={{ color: "#f97316" }}
                >
                  ishvachitfund@gmail.com
                </motion.a>
              </motion.div>
              <motion.div 
                className="flex items-start space-x-3"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <MapPin size={20} className="text-orange mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <p className="text-gray-300">Mon - Sat</p>
                  <p className="text-gray-400 text-sm">9:00 AM - 6:00 PM</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div 
          className="pt-8 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.div 
            className="bg-orange/10 border-l-4 border-orange p-6 rounded-xl mb-8"
            whileHover={{ scale: 1.01, backgroundColor: "rgba(249, 115, 22, 0.15)" }}
          >
            <p className="text-base text-white leading-relaxed">
              <strong className="text-orange text-lg">Disclaimer:</strong> ISHVA Chit Fund Private Limited operates in accordance with applicable laws and regulations. All chit fund plans are subject to terms and conditions. Please read all documents carefully before joining. Past performance is not indicative of future results. We are committed to transparency and ethical business practices.
            </p>
          </motion.div>
          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <motion.p 
              className="text-gray-300 text-base font-semibold"
              whileHover={{ scale: 1.02 }}
            >
              © {currentYear} <span className="text-white font-bold">ISHVA Chit Fund Private Limited</span>. All rights reserved.
            </motion.p>
            <motion.p 
              className="text-gray-400 text-sm mt-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Designed for trust, transparency, and financial growth
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
