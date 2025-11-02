import { MapPin, Clock, Mail, Phone, Instagram, Youtube, Linkedin, MessageSquare, Send } from 'lucide-react';

export default function Contact() {

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-navy via-olive to-navy text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-olive">Touch</span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 max-w-3xl mx-auto">
            Ready to start your SSB journey? We're here to guide you every step of the way.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Contact Form & Info */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-black text-navy mb-6">Send us a Message</h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-gold focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-gold focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-gold focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-gold focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your SSB preparation needs..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold to-gold hover:from-gold hover:to-gold text-navy font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-gold/30 btn-touch flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-gold/10 to-olive/10 rounded-2xl p-8 border-2 border-gold/20">
              <h3 className="text-xl md:text-2xl font-black text-navy mb-6">Quick Contact</h3>

              <div className="space-y-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border-2 border-slate-200 hover:border-gold transition-all hover:shadow-lg group"
                >
                  <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <div className="font-bold text-navy">Call Us</div>
                    <div className="text-slate-600">+91-98765-43210</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border-2 border-slate-200 hover:border-olive transition-all hover:shadow-lg group"
                >
                  <div className="w-12 h-12 bg-olive rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-navy">WhatsApp</div>
                    <div className="text-slate-600">Chat with us instantly</div>
                  </div>
                </a>

                <a
                  href="mailto:info@enlifthub.com"
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border-2 border-slate-200 hover:border-gold transition-all hover:shadow-lg group"
                >
                  <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <div className="font-bold text-navy">Email</div>
                    <div className="text-slate-600">info@enlifthub.com</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Office Info */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-xl">
              <h3 className="text-xl md:text-2xl font-black text-navy mb-6">Visit Our Office</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-navy mb-1">Delhi Center</div>
                    <div className="text-slate-600 text-sm">
                      Enlift Hub Training Center<br />
                      Defence Colony, New Delhi<br />
                      India - 110024
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-navy mb-1">Office Hours</div>
                    <div className="text-slate-600 text-sm">
                      Monday - Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: By Appointment
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-navy to-navy rounded-2xl p-8 text-white">
              <h3 className="text-xl md:text-2xl font-black mb-6">Follow Us</h3>
              <p className="text-slate-300 mb-6">
                Stay updated with daily motivation, SSB tips, and success stories.
              </p>

              <div className="flex gap-4">
                <a
                  href="https://instagram.com/enlifthub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 hover:bg-gold rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://youtube.com/@enlifthub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 hover:bg-red-500 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube className="w-6 h-6" />
                </a>
                <a
                  href="https://linkedin.com/company/enlift-hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 hover:bg-blue-500 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-navy mb-4">
              Frequently Asked <span className="text-gold">Questions</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-gold to-olive mx-auto mb-6 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: 'What is the duration of the SSB preparation course?',
                answer: 'We offer multiple batch options ranging from 2 weeks crash course to 3 months foundation batch.'
              },
              {
                question: 'Do you provide both online and offline classes?',
                answer: 'Yes, we offer both online and offline training options to suit your convenience.'
              },
              {
                question: 'What is your success rate?',
                answer: 'We have successfully recommended 30+ officers with thousands of trained candidates.'
              },
              {
                question: 'Can I join after screening out in SSB?',
                answer: 'Absolutely! We have specialized programs for candidates who need improvement after conference out.'
              },
              {
                question: 'Do you provide study material?',
                answer: 'Yes, comprehensive study material, practice tests, and resources are included in all our courses.'
              },
              {
                question: 'How do I enroll?',
                answer: 'Simply fill the contact form above or call us directly. We\'ll guide you through the enrollment process.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-slate-200 hover:border-gold/50 transition-all hover:shadow-lg">
                <h3 className="text-lg font-black text-navy mb-3">{faq.question}</h3>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}