import { Link, useLocation } from 'react-router-dom';
import { Plane, Phone, Menu, X, Home, Package, Map, FileText, Info, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Packages', path: '/packages', icon: Package },
  { name: 'Destinations', path: '/destinations', icon: Map },
  { name: 'Blog', path: '/blog', icon: FileText },
  { name: 'About Us', path: '/about', icon: Info },
  { name: 'Contact', path: '/contact', icon: Mail },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6',
        isMobileMenuOpen && 'bg-white'
      )}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between max-w-7xl">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 z-50">
          <Plane className={cn("h-8 w-8", isScrolled || isMobileMenuOpen ? "text-blue-600" : "text-white sm:text-blue-600")} />
          <span className={cn(
            "text-2xl font-bold tracking-tight",
            isScrolled || isMobileMenuOpen ? "text-slate-900" : "text-white sm:text-slate-900"
           )}>
            Travelora
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-bold transition-colors hover:text-blue-600 relative py-1",
                location.pathname === link.path 
                  ? "text-blue-600" 
                  : (isScrolled ? "text-slate-700" : "text-slate-200 sm:text-slate-700")
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className={cn(
            "flex items-center gap-2 text-sm font-medium",
            isScrolled ? "text-slate-700" : "text-slate-200 sm:text-slate-700"
          )}>
            <Phone className="h-4 w-4 text-blue-600" />
            <span>+62 812-3456-7890</span>
          </div>
          <Link
            to="/login"
            className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all flex items-center gap-2"
          >
            <span>Sign In</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-in"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-slate-900" />
          ) : (
            <Menu className={cn("h-6 w-6", isScrolled ? "text-slate-900" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl py-6 px-4 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 text-base font-medium py-2.5 px-4 rounded-xl",
                  location.pathname === link.path 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-slate-600 hover:bg-slate-50"
                )}
              >
                <link.icon className="h-5 w-5" />
                {link.name}
              </Link>
            ))}
            <div className="border-t border-slate-100 mt-4 pt-4 px-4 flex flex-col gap-4">
               <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>+62 812-3456-7890</span>
                </div>
                <Link
                  to="/login"
                  className="rounded-full bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
                >
                  Sign In
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
