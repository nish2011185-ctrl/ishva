import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Call backend API
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: 'Message Sent Successfully!',
          description: 'Thank you for your interest. We will contact you within 24 hours on +91 9246350903',
        });
        
        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          interestedAmount: '',
          message: ''
        });
      } else {
        throw new Error(result.detail || 'Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: 'Submission Error',
        description: 'Please call us directly at +91 9246350903 or email ishvachitfund@gmail.com',
        variant: 'destructive'
      });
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

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-navy-50 text-navy rounded-full text-sm font-semibold border border-navy-200">
              Get In Touch
            </span>
          </div>
          <h2 className="text-5xl font-bold text-navy mb-6">
            <span className="text-orange">Contact</span> Us
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Ready to start your financial journey with ISHVA Chit Fund? Get in touch with us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-navy-900 to-navy-800 p-10 rounded-3xl text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Have questions or want to learn more about our chit fund plans? We're here to help. Reach out to us through any of the following channels.
              </p>
              
              {/* Primary Contact */}
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl mb-4 border border-white/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-orange font-bold text-sm tracking-wide uppercase">Primary Contact</span>
                  <CheckCircle2 className="text-orange" size={20} />
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={26} />
                  </div>
                  <div>
                    <a href="tel:+919246350903" className="text-3xl font-bold hover:text-orange transition-colors duration-300">
                      +91 9246350903
                    </a>
                    <p className="text-gray-400 text-sm mt-1">Call us for immediate assistance</p>
                  </div>
                </div>
              </div>

              {/* Other Contact Methods */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-orange" size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Alternate Number</p>
                    <a href="tel:+919246350902" className="text-lg font-semibold hover:text-orange transition-colors duration-300">
                      +91 9246350902
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-orange" size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email Address</p>
                    <a href="mailto:ishvachitfund@gmail.com" className="text-lg font-semibold hover:text-orange transition-colors duration-300 break-all">
                      ishvachitfund@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-orange" size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Office Hours</p>
                    <p className="text-lg font-semibold">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    <p className="text-sm text-gray-400 mt-1">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
            <h3 className="text-2xl font-bold text-navy mb-2">Send us a Message</h3>
            <p className="text-gray-600 mb-8">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
            
            {/* Form Submission Note */}
            <div className="bg-orange-50 border-l-4 border-orange p-4 rounded-lg mb-6">
              <p className="text-sm text-navy font-medium">
                📧 <strong>Note:</strong> Form submissions are currently displayed in the browser console. 
                To receive emails at <strong>ishvachitfund@gmail.com</strong>, backend integration is required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-navy mb-2">
                  Full Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full h-12 text-base"
                />
              </div>

              <div>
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
                  className="w-full h-12 text-base"
                />
              </div>

              <div>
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
                  className="w-full h-12 text-base"
                />
              </div>

              <div>
                <label htmlFor="interestedAmount" className="block text-sm font-bold text-navy mb-2">
                  Interested Amount *
                </label>
                <select
                  id="interestedAmount"
                  name="interestedAmount"
                  required
                  value={formData.interestedAmount}
                  onChange={handleChange}
                  className="w-full h-12 px-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange focus:border-transparent"
                >
                  <option value="">Select amount</option>
                  {amountOptions.map((amount, index) => (
                    <option key={index} value={amount}>{amount}</option>
                  ))}
                </select>
              </div>

              <div>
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
                  className="w-full text-base"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 text-lg rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-105"
              >
                <Send className="mr-2" size={22} />
                Submit Inquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;