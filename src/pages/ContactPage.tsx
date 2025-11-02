import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, MessageCircle, ArrowRight, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: '',
    message: ''
  });

  const handleSubmit = () => {
    alert(`Thank you ${formData.name}! We'll contact you soon on ${formData.phone}`);
  };

  const faqs = [
    {
      question: 'What is the duration of SSB preparation courses?',
      answer: 'We offer 45 days intensive, 3 months comprehensive, and 4 months weekend batches based on your schedule.'
    },
    {
      question: 'Do you provide offline training?',
      answer: 'Yes, we have offline centers with hands-on GTO practice, mock SSB simulations, and personal mentoring.'
    },
    {
      question: 'What is your recommendation rate?',
      answer: 'Our candidates have achieved 92% recommendation rate with 5000+ successful officers across all three forces.'
    },
    {
      question: 'Can I join after screening out?',
      answer: 'Absolutely! We offer specialized repeat candidate programs focusing on personality development and weak areas.'
    },
    {
      question: 'Is study material included?',
      answer: 'Yes, comprehensive notes, psychology workbooks, GTO practice guides, and current affairs material included.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-8 md:py-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-md md:max-w-none mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-400/20 px-3 py-1 rounded-full mb-2 text-xs font-semibold">
              📞 We're Here to Help
            </div>
            <h1 className="text-2xl md:text-4xl font-bold mb-2">Get In Touch</h1>
            <p className="text-sm md:text-base text-blue-200">
              Have questions? Connect with our SSB experts for guidance
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {/* Contact Cards */}
        <div className="max-w-md md:max-w-none mx-auto grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Call Us</h3>
                <a href="tel:+919876543210" className="text-sm text-blue-600 hover:underline">
                  +91-98765-43210
                </a>
                <p className="text-xs text-slate-500 mt-1">Mon-Sat, 9 AM - 6 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">WhatsApp</h3>
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-green-600 hover:underline"
                >
                  Chat Now
                </a>
                <p className="text-xs text-slate-500 mt-1">Quick response guaranteed</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Email</h3>
                <a href="mailto:info@enlifthub.com" className="text-sm text-blue-600 hover:underline">
                  info@enlifthub.com
                </a>
                <p className="text-xs text-slate-500 mt-1">24-hour response time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-md md:max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">Send us a Message</h2>
          <p className="text-sm text-slate-600 mb-6">Fill out the form and we'll get back to you within 24 hours</p>
          
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Select Program</label>
              <select 
                value={formData.program}
                onChange={(e) => setFormData({...formData, program: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              >
                <option value="">Choose a program</option>
                <option value="premium">Premium SSB Batch</option>
                <option value="fasttrack">Fast Track Batch</option>
                <option value="weekend">Weekend Warrior</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Your Message</label>
              <textarea
                rows={4}
                placeholder="Tell us about your SSB preparation goals..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2"
            >
              Send Message <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visit Us */}
        <div className="max-w-md md:max-w-none mx-auto grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Training Center</h3>
                <p className="text-sm text-slate-600">
                  Enlift Hub SSB Academy<br />
                  Defence Colony, New Delhi<br />
                  India - 110024
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline font-semibold"
            >
              Get Directions →
            </a>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">Office Hours</h3>
                <p className="text-sm text-slate-600">
                  Monday - Saturday<br />
                  9:00 AM - 6:00 PM<br />
                  Sunday: By Appointment
                </p>
              </div>
            </div>
            <button className="text-sm text-blue-600 hover:underline font-semibold">
              Book a Visit →
            </button>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-md md:max-w-3xl mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-6">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-4 md:p-5 shadow-sm">
                <h3 className="text-sm md:text-base font-bold text-slate-900 mb-2 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 ml-6 md:ml-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 md:p-10 text-center text-white">
          <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">Still Have Questions?</h3>
          <p className="text-sm md:text-base mb-4 md:mb-6 opacity-90">
            Our SSB counselors are available to help you choose the right program
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href="tel:+919876543210"
              className="bg-white hover:bg-slate-100 text-blue-600 font-bold px-6 py-3 rounded-xl transition inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}