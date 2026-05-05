import { Link } from 'react-router-dom';
import { Plane, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-16 pb-8 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Brand */}
          <div className="flex flex-col gap-6 lg:col-span-3">
            <Link to="/" className="flex items-center gap-2">
              <Plane className="h-7 w-7 text-blue-500" />
              <span className="text-xl font-bold tracking-tight text-white">Travelora</span>
            </Link>
            <p className="text-[13px] leading-relaxed text-slate-400 max-w-[250px]">
              Travelora is your trusted travel partner to explore the world. We create amazing experiences you'll never forget.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-colors">
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-colors">
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-colors">
                <Youtube className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-colors">
                <Twitter className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/packages" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Packages</Link></li>
              <li><Link to="/destinations" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Destinations</Link></li>
              <li><Link to="/blog" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link to="/about" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Support</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/contact" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/terms" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/booking-guide" className="text-[13px] text-slate-400 hover:text-blue-400 transition-colors">Booking Guide</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Contact Us</h3>
            <ul className="flex flex-col gap-4 mt-1">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="text-[13px] text-slate-400">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="text-[13px] text-slate-400">info@travelora.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <span className="text-[13px] text-slate-400 leading-relaxed">Jl. Sunset Road No. 88,<br />Kuta, Bali, Indonesia</span>
              </li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Payment Methods</h3>
            <div className="grid grid-cols-2 lg:grid-cols-2 gap-2 max-w-[140px]">
              <div className="h-8 bg-white rounded flex items-center justify-center p-1"><img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-full object-contain" /></div>
              <div className="h-8 bg-white rounded flex items-center justify-center p-1"><img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3 object-contain" /></div>
              <div className="h-8 bg-white rounded flex items-center justify-center p-1"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-full object-contain" /></div>
              <div className="h-8 bg-white rounded flex items-center justify-center p-1"><img src="https://upload.wikimedia.org/wikipedia/id/e/e0/BCA_logo.svg" alt="BCA" className="h-4 object-contain" /></div>
              <div className="h-8 bg-white rounded flex items-center justify-center p-1"><img src="https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg" alt="Mandiri" className="h-3 object-contain" /></div>
              <div className="h-8 bg-white rounded flex items-center justify-center p-1 text-[#005e6a] font-bold text-xs">BNI</div>
            </div>
          </div>

        </div>

        <button 
          onClick={scrollToTop}
          className="absolute right-4 md:right-8 bottom-[72px] h-10 w-10 md:h-12 md:w-12 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>

        {/* Bottom */}
        <div className="pt-6 border-t border-slate-800 text-center">
          <p className="text-[12px] text-slate-500 text-center w-full block">© 2024 Travelora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
