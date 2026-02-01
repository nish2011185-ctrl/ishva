import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { motion } from 'framer-motion';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interestedAmount: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppMessage = () => {
    const timestamp = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
    
    const message = `*New Inquiry - ISHVA Chit Fund*
━━━━━━━━━━━━━━━━━━━━

*👤 Name:* ${formData.name}
*📞 Phone:* ${formData.phone}
*📧 Email:* ${formData.email}
*💰 Interested Amount:* ${formData.interestedAmount}

*💬 Message:*
${formData.message || 'No additional message'}

━━━━━━━━━━━━━━━━━━━━
📅 Submitted: ${timestamp}`;
    
    return encodeURIComponent(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Save to database first
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Generate WhatsApp URL with pre-filled message
        const whatsappNumber = '919246350903';
        const whatsappMessage = generateWhatsAppMessage();
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        
        toast({
          title: 'Opening WhatsApp...',
          description: 'Please click Send in WhatsApp to submit your inquiry directly to us!',
        });
        
        // Open WhatsApp in new tab
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          interestedAmount: '',
          message: ''
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      // Even if backend fails, still allow WhatsApp submission
      const whatsappNumber = '919246350903';
      const whatsappMessage = generateWhatsAppMessage();
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
      
      toast({
        title: 'Opening WhatsApp...',
        description: 'Click Send in WhatsApp to submit your inquiry.',
      });
      
      window.open(whatsappUrl, '_blank');
      
      setFormData({
        name: '',
        phone: '',
        email: '',
        interestedAmount: '',
        message: ''
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const amountOptions = [
    '₹5 Lakhs',
    '₹10 Lakhs',
    '₹25 Lakhs',
    '₹30 Lakhs',
    '₹50 Lakhs',
    '₹1 Crore'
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: "8rem",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const contactItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.15, duration: 0.5 }
    })
  };

  const formFieldVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4 }
    })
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

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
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
              whileHover={{ scale: 1.05 }}
            >
              Get In Touch
            </motion.span>
          </motion.div>
          <motion.h2 
            className="text-5xl font-bold text-navy mb-6"
            variants={itemVariants}
          >
            Contact Us
          </motion.h2>
          <motion.div 
            className="h-1.5 bg-navy mx-auto mb-8 rounded-full"
            variants={lineVariants}
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Ready to start your financial journey with ISHVA Chit Fund Private Limited? Get in touch with us today.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <motion.div 
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-gradient-to-br from-navy-900 to-navy-800 p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ boxShadow: "0 30px 60px rgba(10, 22, 40, 0.3)" }}
            >
              {/* Animated background elements */}
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"
                animate={{ scale: [1, 1.3, 1], x: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-60 h-60 bg-orange-500/5 rounded-full blur-3xl"
                animate={{ scale: [1, 1.2, 1], y: [0, -20, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
              />

              <motion.h3 
                className="text-3xl font-bold mb-4 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Let's Connect
              </motion.h3>
              <motion.p 
                className="text-gray-300 mb-8 text-lg leading-relaxed relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Have questions or want to learn more about our chit fund plans? We're here to help. Reach out to us through any of the following channels.
              </motion.p>
              
              {/* Primary Contact */}
              <motion.div 
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl mb-4 border border-white/20 relative z-10"
                custom={0}
                variants={contactItemVariants}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-orange font-bold text-sm tracking-wide uppercase">Primary Contact</span>
                  <motion.div variants={pulseVariants} animate="animate">
                    <CheckCircle2 className="text-orange" size={20} />
                  </motion.div>
                </div>
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(249, 115, 22, 0.4)",
                        "0 0 0 10px rgba(249, 115, 22, 0)",
                        "0 0 0 0 rgba(249, 115, 22, 0)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Phone className="text-white" size={26} />
                  </motion.div>
                  <div>
                    <motion.a 
                      href="tel:+919246350903" 
                      className="text-3xl font-bold hover:text-orange transition-colors duration-300"
                      whileHover={{ x: 5 }}
                    >
                      +91 9246350903
                    </motion.a>
                    <p className="text-gray-400 text-sm mt-1">Call us for immediate assistance</p>
                  </div>
                </div>
              </motion.div>

              {/* Other Contact Methods */}
              <div className="space-y-4 relative z-10">
                <motion.div 
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl"
                  custom={1}
                  variants={contactItemVariants}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", x: 5 }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Phone className="text-orange" size={22} />
                  </motion.div>
                  <div>
                    <p className="text-sm text-gray-400">Alternate Number</p>
                    <a href="tel:+919246350902" className="text-lg font-semibold hover:text-orange transition-colors duration-300">
                      +91 9246350902
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl"
                  custom={2}
                  variants={contactItemVariants}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", x: 5 }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Mail className="text-orange" size={22} />
                  </motion.div>
                  <div>
                    <p className="text-sm text-gray-400">Email Address</p>
                    <a href="mailto:ishvachitfund@gmail.com" className="text-lg font-semibold hover:text-orange transition-colors duration-300 break-all">
                      ishvachitfund@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl"
                  custom={3}
                  variants={contactItemVariants}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", x: 5 }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                  >
                    <MapPin className="text-orange" size={22} />
                  </motion.div>
                  <div>
                    <p className="text-sm text-gray-400">Office Hours</p>
                    <p className="text-lg font-semibold">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    <p className="text-sm text-gray-400 mt-1">Sunday: Closed</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ boxShadow: "0 30px 60px rgba(0,0,0,0.1)" }}
          >
            <motion.h3 
              className="text-2xl font-bold text-navy mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Send us a Message
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Fill out the form below and we'll get back to you within 24 hours.
            </motion.p>
            
            {/* WhatsApp Submission Note */}
            <motion.div 
              className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <MessageCircle className="text-green-600 flex-shrink-0" size={20} />
                </motion.div>
                <p className="text-sm text-green-900 font-medium">
                  Your inquiry will be sent directly to our WhatsApp for <strong>instant response!</strong>
                </p>
              </div>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div custom={0} variants={formFieldVariants} initial="hidden" whileInView="visible">
                <label htmlFor="name" className="block text-sm font-bold text-navy mb-2">
                  Full Name *
                </label>
                <motion.div whileFocus={{ scale: 1.01 }}>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full h-12 text-base transition-all duration-300 focus:ring-2 focus:ring-orange"
                  />
                </motion.div>
              </motion.div>

              <motion.div custom={1} variants={formFieldVariants} initial="hidden" whileInView="visible">
                <label htmlFor="phone" className="block text-sm font-bold text-navy mb-2">
                  Phone Number *
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full h-12 text-base transition-all duration-300 focus:ring-2 focus:ring-orange"
                />
              </motion.div>

              <motion.div custom={2} variants={formFieldVariants} initial="hidden" whileInView="visible">
                <label htmlFor="email" className="block text-sm font-bold text-navy mb-2">
                  Email Address *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full h-12 text-base transition-all duration-300 focus:ring-2 focus:ring-orange"
                />
              </motion.div>

              <motion.div custom={3} variants={formFieldVariants} initial="hidden" whileInView="visible">
                <label htmlFor="interestedAmount" className="block text-sm font-bold text-navy mb-2">
                  Interested Amount *
                </label>
                <select
                  id="interestedAmount"
                  name="interestedAmount"
                  required
                  value={formData.interestedAmount}
                  onChange={handleChange}
                  className="w-full h-12 px-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select amount</option>
                  {amountOptions.map((amount, index) => (
                    <option key={index} value={amount}>{amount}</option>
                  ))}
                </select>
              </motion.div>

              <motion.div custom={4} variants={formFieldVariants} initial="hidden" whileInView="visible">
                <label htmlFor="message" className="block text-sm font-bold text-navy mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements or any questions you have"
                  rows={4}
                  className="w-full text-base transition-all duration-300 focus:ring-2 focus:ring-orange"
                />
              </motion.div>

              <motion.div
                custom={5}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 text-lg rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <motion.div
                      animate={isSubmitting ? {} : { x: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <MessageCircle className="mr-2" size={22} />
                    </motion.div>
                    {isSubmitting ? 'Processing...' : 'Send via WhatsApp'}
                  </Button>
                </motion.div>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
