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
      answer: 'ISHVA Chit Fund operates on a 20-month cycle. Members contribute monthly installments based on their chosen plan (₹5 Lakhs to ₹1 Crore). Each month, an auction is conducted where members can bid for the pooled amount. The process is transparent, secure, and follows all regulatory guidelines.'
    },
    {
      question: 'What are the benefits of joining a chit fund?',
      answer: 'Chit funds offer multiple benefits: disciplined savings habit, access to lump sum amounts without traditional loan processes, competitive returns, flexible bidding options, and a community-based financial support system. They serve both as a savings instrument and a source of credit.'
    },
    {
      question: 'Is my investment secure with ISHVA?',
      answer: 'Yes, absolutely. ISHVA Chit Fund operates with complete transparency and follows all legal and regulatory requirements. We maintain proper documentation, conduct regular audits, and ensure that all transactions are secure. Your financial security is our top priority.'
    },
    {
      question: 'What is the duration of the chit fund plans?',
      answer: 'All our chit fund plans operate on a fixed 20-month duration. This provides a balanced timeframe for both savings accumulation and access to funds through the bidding process.'
    },
    {
      question: 'How do I join ISHVA Chit Fund?',
      answer: 'Joining is simple! Contact us through phone (9246350902, 9246350903), email (rishvachitfund@gmail.com), or fill out the contact form on our website. Our team will guide you through the registration process, explain the plans in detail, and help you choose the best option for your financial needs.'
    },
    {
      question: 'What documents are required to join?',
      answer: 'To join ISHVA Chit Fund, you will need basic KYC documents including ID proof (Aadhaar, PAN card), address proof, passport-size photographs, and bank account details. Our team will guide you through the complete documentation process.'
    },
    {
      question: 'Can I withdraw my money before the plan matures?',
      answer: 'Chit funds are designed for the full duration. However, you can participate in monthly auctions to access the pooled amount when you need funds. Our team can explain the bidding process and how to optimize your participation based on your financial requirements.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-orange-600">Questions</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Find answers to common questions about chit funds and our services.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border-2 border-gray-200 rounded-lg px-6 hover:border-orange-600 transition-colors duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-orange-600">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;