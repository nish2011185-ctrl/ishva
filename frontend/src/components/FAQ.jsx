import React from 'react';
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

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-orange-50 text-orange rounded-full text-sm font-semibold border border-orange-200">
              Common Questions
            </span>
          </div>
          <h2 className="text-5xl font-bold text-navy mb-6">
            Frequently Asked <span className="text-orange">Questions</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 leading-relaxed">
            Find answers to common questions about chit funds and our services.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border-2 border-gray-200 rounded-2xl px-8 py-2 hover:border-orange hover:shadow-lg transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-bold text-navy hover:text-orange text-lg py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed text-base pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-orange-50 to-orange-100 rounded-3xl p-10 border-2 border-orange-200">
          <h3 className="text-2xl font-bold text-navy mb-4">Still have questions?</h3>
          <p className="text-gray-700 mb-6 text-lg">
            Our team is here to help. Contact us for personalized assistance.
          </p>
          <a
            href="tel:+919246350903"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Call Us: +91 9246350903
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;