import { X, Phone, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';

interface WelcomeModalProps {
  onNavigate: (page: string) => void;
}

export default function WelcomeModal({ onNavigate }: WelcomeModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem('hasSeenWelcomeModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('hasSeenWelcomeModal', 'true');
  };

  const handleNavigate = (page: string) => {
    handleClose();
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in" onClick={handleClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>

          <div className="p-8 text-center">
            <div className="mb-6">
              <img
                src="/1754547640098 copy.jpeg"
                alt="Enlift Hub Logo"
                className="w-32 h-32 mx-auto mb-4"
              />
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Welcome to Enlift Hub!
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Where Confidence takes Flight
            </p>

            <div className="space-y-3">
              <button
                onClick={() => handleNavigate('contact')}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Contact Us for SSB Preparation
              </button>

              <button
                onClick={() => handleNavigate('about-ssb')}
                className="w-full border-2 border-slate-300 hover:border-amber-500 hover:bg-amber-50 text-slate-700 font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Know More About SSB
              </button>
            </div>

            <button
              onClick={handleClose}
              className="mt-6 text-slate-500 hover:text-slate-700 text-sm transition-colors"
            >
              Continue to Website
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
