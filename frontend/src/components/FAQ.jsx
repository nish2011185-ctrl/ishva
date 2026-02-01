import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: 'What is a Chit Fund?',
      answer: 'A chit fund is a traditional savings and credit system where a group of individuals contribute a fixed amount regularly over a predetermined period. Members can bid to receive the pooled amount during monthly auctions, making it an effective way to save and access funds when needed.'
    },
    {
      question: 'How does ISHVA Chit Fund work?',
      answer: 'ISHVA Chit Fund Private Limited operates on a 20-month cycle. Members contribute monthly installments based on their chosen plan (₹5 Lakhs, ₹10 Lakhs, ₹25 Lakhs, ₹30 Lakhs, ₹50 Lakhs, or ₹1 Crore). Each month, an auction is conducted where members can bid for the pooled amount. The process is transparent, secure, and follows all regulatory guidelines.'
    },
    {
      question: 'What are the benefits of joining a chit fund?',
      answer: 'Chit funds offer multiple benefits: disciplined savings habit, access to lump sum amounts without traditional loan processes, competitive returns, flexible bidding options, and a community-based financial support system. They serve both as a savings instrument and a source of credit.'
    },
    {
      question: 'Is my investment secure with ISHVA?',
      answer: 'Yes, absolutely. ISHVA Chit Fund Private Limited operates with complete transparency and follows all legal and regulatory requirements. We maintain proper documentation, conduct regular audits, and ensure that all transactions are secure. Your financial security is our top priority.'
    },
    {
      question: 'What is the duration of the chit fund plans?',
      answer: 'All our chit fund plans operate on a fixed 20-month duration. This provides a balanced timeframe for both savings accumulation and access to funds through the bidding process.'
    },
    {
      question: 'How do I join ISHVA Chit Fund?',
      answer: 'Joining is simple! Contact us through phone (+91 9246350903 - Primary, +91 9246350902 - Alternate), email (ishvachitfund@gmail.com), or fill out the contact form on our website. Our team at ISHVA Chit Fund Private Limited will guide you through the registration process, explain the plans in detail, and help you choose the best option for your financial needs.'
    },
    {
      question: 'What documents are required to join?',
      answer: 'To join ISHVA Chit Fund Private Limited, you will need basic KYC documents including ID proof (Aadhaar, PAN card), address proof, passport-size photographs, and bank account details. Our team will guide you through the complete documentation process.'
    },
    {
      question: 'Can I withdraw my money before the plan matures?',
      answer: 'Chit funds are designed for the full duration. However, you can participate in monthly auctions to access the pooled amount when you need funds. Our team can explain the bidding process and how to optimize your participation based on your financial requirements.'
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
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

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div 
            className="inline-block mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span 
              className="px-4 py-2 bg-gray-100 text-navy rounded-full text-sm font-semibold border border-gray-300"
              whileHover={{ scale: 1.05, backgroundColor: "#f5f5f5" }}
            >
              Common Questions
            </motion.span>
          </motion.div>
          
          <motion.h2 
            className="text-5xl font-bold text-navy mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Frequently Asked <span className="text-navy">Questions</span>
          </motion.h2>
          
          <motion.div 
            className="h-1.5 bg-navy mx-auto mb-8 rounded-full"
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
          />
          
          <motion.p 
            className="text-xl text-gray-600 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Find answers to common questions about chit funds and our services.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                custom={index}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-white border-2 border-gray-200 rounded-2xl px-8 py-2 hover:border-orange hover:shadow-lg transition-all duration-300 data-[state=open]:border-orange data-[state=open]:shadow-lg"
                  >
                    <AccordionTrigger className="text-left font-bold text-navy hover:text-orange text-lg py-6 transition-colors duration-300">
                      <motion.span
                        initial={{ opacity: 0.8 }}
                        whileHover={{ opacity: 1 }}
                      >
                        {faq.question}
                      </motion.span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 leading-relaxed text-base pb-6">
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {faq.answer}
                      </motion.p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div 
          className="mt-16 text-center bg-gradient-to-r from-orange-50 to-orange-100 rounded-3xl p-10 border-2 border-orange-200 relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ boxShadow: "0 25px 50px rgba(249, 115, 22, 0.15)" }}
        >
          {/* Animated background circles */}
          <motion.div
            className="absolute -top-10 -left-10 w-40 h-40 bg-orange-200 rounded-full opacity-30 blur-2xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 20, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-10 -right-10 w-60 h-60 bg-orange-300 rounded-full opacity-20 blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              y: [0, -20, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.h3 
            className="text-2xl font-bold text-navy mb-4 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Still have questions?
          </motion.h3>
          
          <motion.p 
            className="text-gray-700 mb-6 text-lg relative z-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Our team is here to help. Contact us for personalized assistance.
          </motion.p>
          
          <motion.a
            href="tel:+919246350903"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl relative z-10"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Call Us: +91 9246350903
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
