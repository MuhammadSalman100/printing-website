import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { ASSETS } from '../config/assets';

export default function Header({ currentPage, setCurrentPage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-brand-yellow text-brand-black px-4 py-2 text-xs md:text-sm font-semibold flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0 z-40 relative">
        <div className="flex flex-wrap justify-center items-center gap-4">
          <a href="tel:7073653627" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
            <Phone size={14} className="text-brand-black" />
            <span>(707) 365-3627</span>
          </a>
          <span className="hidden md:inline text-brand-black/30">|</span>
          <a href="mailto:Luis1amezcua@gmail.com" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
            <Mail size={14} className="text-brand-black" />
            <span>Luis1amezcua@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <div className="flex items-center gap-1">
            <MapPin size={14} className="text-brand-black" />
            <span>1740 Broadway St, Vallejo, CA 94589</span>
          </div>
          <span className="hidden md:inline text-brand-black/30">|</span>
          <div className="flex items-center gap-3">
            <a href="https://www.facebook.com/luis.amezcua.942" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="Facebook">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="https://www.instagram.com/elherederoprintingllc?igsh=NTc4MTIwNjQ2YQ==" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="Instagram">
              <svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.youtube.com/@ElHerederoprintingllc" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="YouTube">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.524 3.545 12 3.545 12 3.545s-7.524 0-9.388.51a3.003 3.003 0 0 0-2.11 2.108C0 8.029 0 12 0 12s0 3.971.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.476 20.455 12 20.455 12 20.455s7.524 0 9.388-.51a3.003 3.003 0 0 0 2.11-2.108C24 15.971 24 12 24 12s0-3.971-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@elherederoprintingllc?_t=ZM-8u1eyPnHVH4&_r=1" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="TikTok">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.95-1.72-.1.08-.2.17-.3.25v6.52c-.03 2.36-.91 4.73-2.67 6.32-1.85 1.7-4.52 2.45-7.01 2.05-2.9-.44-5.54-2.52-6.52-5.32-.97-2.73-.42-6.03 1.48-8.19 1.7-1.95 4.38-2.82 6.94-2.29v4.11a4.24 4.24 0 0 0-3.13 1.83c-.88 1.25-.97 3.01-.19 4.32.74 1.28 2.21 2.1 3.69 2.02 1.48-.05 2.92-.98 3.48-2.37.36-.88.39-1.86.37-2.8V5.02c-.01-1.66-.01-3.33-.02-5z"/></svg>
            </a>
            <a href="https://www.manta.com/c/m1w49cx/el-heredero-printing-and-embroidery" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="Search">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 512 512"><path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"/></svg>
            </a>
            <a href="https://www.merchantcircle.com/el-heredero-printing-and-embroidery-vallejo-ca" target="_blank" rel="noopener noreferrer" className="w-4 h-4 hover:text-brand-blue transition-colors flex items-center justify-center" aria-label="Medium">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 448 512"><path d="M0 32v448h448V32H0zm372.2 106.1l-24 23c-2.1 1.6-3.1 4.2-2.7 6.7v169.3c-.4 2.6.6 5.2 2.7 6.7l23.5 23v5.1h-118V367l24.3-23.6c2.4-2.4 2.4-3.1 2.4-6.7V199.8l-67.6 171.6h-9.1L125 199.8v115c-.7 4.8 1 9.7 4.4 13.2l31.6 38.3v5.1H71.2v-5.1l31.6-38.3c3.4-3.5 4.9-8.4 4.1-13.2v-133c.4-3.7-1-7.3-3.8-9.8L75 138.1V133h87.3l67.4 148L289 133.1h83.2v5z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav 
        className={`w-full bg-brand-black text-white transition-all duration-300 ${
          isScrolled 
            ? 'fixed top-0 shadow-xl border-b border-brand-blue/30 py-2' 
            : 'relative py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
          
          {/* Logo Container (Centered) */}
          <div className="flex justify-between items-center w-full md:justify-center relative mb-2 md:mb-4">
            <div 
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <img 
                src={ASSETS.logo} 
                alt="El Heredero Printing LLC" 
                className="h-10 md:h-14 object-contain group-hover:scale-105 transition-all duration-300"
              />
              <div className="flex flex-col items-start leading-none">
                <span className="text-lg md:text-xl font-black tracking-wider font-display text-white">
                  EL HEREDERO
                </span>
                <span className="text-[9px] md:text-xs font-bold tracking-widest text-brand-yellow mt-1 uppercase">
                  Printing & Embroidery
                </span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-brand-yellow p-1 transition-colors relative z-50"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Nav Items (Centered below Logo for Desktop) */}
          <div className="hidden md:flex items-center justify-center gap-8 mt-2 w-full border-t border-gray-800 pt-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  window.scrollTo(0, 0);
                }}
                className={`relative px-4 py-2 font-display text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${
                  currentPage === item.id 
                    ? 'text-brand-yellow' 
                    : 'text-gray-300 hover:text-brand-yellow'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div 
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-yellow"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => {
                setCurrentPage('contact');
                setTimeout(() => {
                  const el = document.getElementById('contact-form-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="bg-brand-blue hover:bg-brand-yellow text-white hover:text-brand-black px-5 py-2 rounded font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 ml-4 hover:scale-105"
            >
              Get Free Quote
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden w-full bg-brand-black border-t border-gray-800 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setIsMobileMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}
                    className={`w-full text-left py-2 font-display text-base uppercase tracking-widest font-bold border-b border-gray-900 pb-2 ${
                      currentPage === item.id ? 'text-brand-yellow' : 'text-gray-300 hover:text-brand-yellow'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    setIsMobileMenuOpen(false);
                    setTimeout(() => {
                      const el = document.getElementById('contact-form-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-full text-center bg-brand-blue text-white py-3 rounded font-display text-sm uppercase tracking-widest font-bold hover:bg-brand-yellow hover:text-brand-black transition-colors"
                >
                  Get Free Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
