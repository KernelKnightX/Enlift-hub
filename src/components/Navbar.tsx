import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { user, userProfile } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'About Us', path: 'about-us' },
    { name: 'Blogs', path: 'blogs' },
    { name: 'Success Stories', path: 'success-stories' },
    { name: 'Programs', path: 'programs' },
    { name: 'Contact', path: 'contact' }
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group"
          >
            <img
              src="/images/logo.png"
              alt="Enlift Hub Logo"
              className="w-12 h-12 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="text-left">
              <div className="text-xl font-bold text-slate-900">Enlift Hub</div>
              <div className="text-xs text-slate-600">Where Confidence takes Flight</div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === link.path
                    ? 'bg-gradient-to-r from-gold to-gold text-navy'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </button>
            ))}

            {user && (
              <>
                <button
                  onClick={() => handleNavClick('profile')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                    currentPage === 'profile'
                      ? 'bg-gradient-to-r from-gold to-gold text-navy'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {userProfile ? userProfile.firstName : 'Profile'}
                </button>

                {/* Admin access hidden from navbar - use /enlift-hub-adminaccess URL directly */}
              </>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-900" />
            ) : (
              <Menu className="w-6 h-6 text-slate-900" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === link.path
                    ? 'bg-gradient-to-r from-gold to-gold text-navy'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </button>
            ))}

            {user && (
              <>
                <button
                  onClick={() => handleNavClick('profile')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                    currentPage === 'profile'
                      ? 'bg-gradient-to-r from-gold to-gold text-navy'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {userProfile ? userProfile.firstName : 'Profile'}
                </button>

                {/* Admin access completely hidden from navbar - use /enlift-hub-adminaccess URL directly */}
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
