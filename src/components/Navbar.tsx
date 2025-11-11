import { useState, useEffect } from 'react';
import { Search, Menu, X, BookOpen, Heart, Dumbbell, Cpu, Sparkles } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Health', icon: Heart },
    { name: 'Fitness', icon: Dumbbell },
    { name: 'Books', icon: BookOpen },
    { name: 'Technology', icon: Cpu },
    { name: 'More', icon: Sparkles },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center transition-transform hover:scale-110 ${
              scrolled ? 'shadow-md' : 'shadow-xl'
            }`}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className={`transition-colors ${
              scrolled ? 'text-gray-900' : 'text-white'
            }`}>
              ArticleHub
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.name}
                  className={`flex items-center gap-2 transition-all hover:scale-105 ${
                    scrolled
                      ? 'text-gray-700 hover:text-purple-600'
                      : 'text-white hover:text-purple-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              className={`p-2 rounded-lg transition-all hover:scale-110 ${
                scrolled
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-all ${
                scrolled
                  ? 'bg-gray-100 text-gray-700'
                  : 'bg-white/20 text-white backdrop-blur-sm'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 bg-white/95 backdrop-blur-md rounded-b-2xl shadow-xl">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.name}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
