import React from 'react';
import { Shield, Instagram, Youtube, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const quickLinks = ['About SSB', 'Programs', 'Success Stories', 'Contact'];
  
  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/enlifthub', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/@enlifthub', label: 'YouTube' },
    { icon: Linkedin, href: 'https://linkedin.com/company/enlift-hub', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Main Content - Mobile Optimized */}
        <div className="space-y-6 mb-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-bold">Enlift Hub</span>
                <div className="text-xs text-slate-400">SSB Coaching Academy</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Premier SSB training academy for future officers of Indian Armed Forces.
            </p>
          </div>

          {/* Quick Links - Mobile: 2 columns */}
          <div>
            <h4 className="font-bold text-sm mb-2 text-blue-400">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a key={link} href="#" className="text-xs text-slate-400 hover:text-white transition">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm mb-2 text-blue-400">Contact</h4>
            <div className="space-y-1.5">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition">
                <Phone className="w-3.5 h-3.5" />
                <span>+91-98765-43210</span>
              </a>
              <a href="mailto:info@enlifthub.com" className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition">
                <Mail className="w-3.5 h-3.5" />
                <span>info@enlifthub.com</span>
              </a>
              <div className="flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 mt-0.5" />
                <span>Defence Colony, New Delhi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-slate-800">
          <div className="flex flex-col gap-3">
            {/* Social Links */}
            <div className="flex items-center justify-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            
            {/* Copyright */}
            <p className="text-xs text-slate-400 text-center">
              © 2025 Enlift Hub. All Rights Reserved.
            </p>
            
            {/* Legal Links */}
            <div className="flex justify-center gap-4 text-xs text-slate-400">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}