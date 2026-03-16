import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Only the home page has a dark hero section
  const hasDarkHero = location.pathname === '/';
  
  // If we are not scrolled and not on the home page, we need dark text
  const needsDarkText = !scrolled && !hasDarkHero;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-700 ease-[0.22,1,0.36,1]',
        scrolled ? 'bg-white/80 backdrop-blur-2xl border-b border-brand-dark/5 py-4 shadow-sm' : 'bg-transparent py-8'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 z-50 group">
          <img 
            src="https://i.imgur.com/9RzNWzw.png" 
            alt="Sezers Garden Services Logo" 
            className="h-[40px] md:h-[60px] w-auto object-contain transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-105 brightness-150 contrast-125"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'relative text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-500 group py-2',
                  scrolled || needsDarkText ? 'text-brand-dark/60 hover:text-brand-dark' : 'text-white/70 hover:text-white',
                  isActive && (scrolled || needsDarkText ? 'text-brand-dark' : 'text-white')
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-[1px] transform origin-left transition-transform duration-500 ease-[0.22,1,0.36,1]",
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  scrolled || needsDarkText ? "bg-brand-dark" : "bg-white"
                )} />
              </Link>
            );
          })}
          <Link
            to="/contact"
            className={cn(
              "px-8 py-3.5 rounded-full text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-700 ease-[0.22,1,0.36,1] border relative overflow-hidden group",
              scrolled || needsDarkText
                ? "bg-brand-dark text-white border-brand-dark hover:text-brand-dark" 
                : "bg-white text-brand-dark border-white hover:text-white"
            )}
          >
            <div className={cn(
              "absolute inset-0 transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100",
              scrolled || needsDarkText ? "bg-white" : "bg-brand-dark"
            )} />
            <span className="relative z-10">Get a Quote</span>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className={cn("w-6 h-6 transition-colors", "text-brand-dark")} />
          ) : (
            <Menu className={cn("w-6 h-6 transition-colors", scrolled || needsDarkText ? "text-brand-dark" : "text-white")} />
          )}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-brand-light z-40 md:hidden flex flex-col items-center justify-center gap-8"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      'text-4xl font-serif text-brand-dark transition-colors hover:text-brand-accent',
                      location.pathname === link.path && 'italic text-brand-accent'
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.1, duration: 0.5 }}
              >
                <Link
                  to="/contact"
                  className="mt-8 px-10 py-4 border border-brand-dark text-brand-dark rounded-full text-sm tracking-widest uppercase font-medium hover:bg-brand-dark hover:text-white transition-colors"
                >
                  Get a Quote
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
