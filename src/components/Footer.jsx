import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { ASSETS } from '../config/assets';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="relative bg-brand-black text-gray-300 font-sans border-t border-brand-blue/30 pt-16 pb-8 overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          src={ASSETS.videos.footerBackground} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0c0c0c]/90 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Column 1: Company Logo & Description */}
        <div className="flex flex-col gap-4">
          <div 
            onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
            className="flex items-center gap-3 cursor-pointer group select-none w-fit"
          >
            <img 
              src={ASSETS.logo} 
              alt="Custom Digital Screen Printing LLC" 
              className="h-12 object-contain group-hover:scale-105 transition-all duration-300"
            />
            <div className="flex flex-col items-start leading-none">
              <span className="text-lg font-black tracking-wider font-display text-white">
                CUSTOM DIGITAL
              </span>
              <span className="text-[9px] font-bold tracking-widest text-brand-yellow mt-1 uppercase">
                Screen Printing
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mt-2 font-semibold">
            At Custom Digital Screen Printing, we specialize in high-quality custom apparel and promotional products. With 6 years of industry experience, we represent your brand with quality and style.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="https://www.facebook.com/luis.amezcua.942" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="https://www.instagram.com/elherederoprintingllc?igsh=NTc4MTIwNjQ2YQ==" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.youtube.com/@ElHerederoprintingllc" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.524 3.545 12 3.545 12 3.545s-7.524 0-9.388.51a3.003 3.003 0 0 0-2.11 2.108C0 8.029 0 12 0 12s0 3.971.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.476 20.455 12 20.455 12 20.455s7.524 0 9.388-.51a3.003 3.003 0 0 0 2.11-2.108C24 15.971 24 12 24 12s0-3.971-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@elherederoprintingllc?_t=ZM-8u1eyPnHVH4&_r=1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="TikTok">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.95-1.72-.1.08-.2.17-.3.25v6.52c-.03 2.36-.91 4.73-2.67 6.32-1.85 1.7-4.52 2.45-7.01 2.05-2.9-.44-5.54-2.52-6.52-5.32-.97-2.73-.42-6.03 1.48-8.19 1.7-1.95 4.38-2.82 6.94-2.29v4.11a4.24 4.24 0 0 0-3.13 1.83c-.88 1.25-.97 3.01-.19 4.32.74 1.28 2.21 2.1 3.69 2.02 1.48-.05 2.92-.98 3.48-2.37.36-.88.39-1.86.37-2.8V5.02c-.01-1.66-.01-3.33-.02-5z"/></svg>
            </a>
            <a href="https://www.manta.com/c/m1w49cx/el-heredero-printing-and-embroidery" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="Search">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 512 512"><path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"/></svg>
            </a>
            <a href="https://www.merchantcircle.com/el-heredero-printing-and-embroidery-vallejo-ca" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black text-gray-400 transition-colors" aria-label="Medium">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 448 512"><path d="M0 32v448h448V32H0zm372.2 106.1l-24 23c-2.1 1.6-3.1 4.2-2.7 6.7v169.3c-.4 2.6.6 5.2 2.7 6.7l23.5 23v5.1h-118V367l24.3-23.6c2.4-2.4 2.4-3.1 2.4-6.7V199.8l-67.6 171.6h-9.1L125 199.8v115c-.7 4.8 1 9.7 4.4 13.2l31.6 38.3v5.1H71.2v-5.1l31.6-38.3c3.4-3.5 4.9-8.4 4.1-13.2v-133c.4-3.7-1-7.3-3.8-9.8L75 138.1V133h87.3l67.4 148L289 133.1h83.2v5z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Our Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-base border-l-2 border-brand-yellow pl-3">
            Our Links
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm mt-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Services' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <li key={link.id}>
                <button 
                  onClick={() => { setCurrentPage(link.id); window.scrollTo(0, 0); }}
                  className="hover:text-brand-yellow transition-colors text-left cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Business Hours */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-base border-l-2 border-brand-yellow pl-3">
            Schedule
          </h4>
          <ul className="flex flex-col gap-3 text-sm mt-2 text-gray-400">
            <li className="flex items-start gap-2">
              <Clock size={16} className="text-brand-yellow shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Monday to Saturday</p>
                <p className="text-xs">12:00 md - 6:00 pm</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="text-brand-yellow shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Sunday</p>
                <p className="text-xs">Closed</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-base border-l-2 border-brand-yellow pl-3">
            Contact
          </h4>
          <ul className="flex flex-col gap-3 text-sm mt-2 text-gray-400">
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="text-brand-yellow shrink-0 mt-0.5" />
              <a href="tel:7073653627" className="hover:text-brand-yellow transition-colors">
                (707) 365-3627
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="text-brand-yellow shrink-0 mt-0.5" />
              <a href="mailto:Luis1amezcua@gmail.com" className="hover:text-brand-yellow transition-colors break-all">
                Luis1amezcua@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-brand-yellow shrink-0 mt-0.5" />
              <span className="leading-relaxed font-semibold">
                Serving California &amp;<br />surrounding areas
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <div>
          &copy; {new Date().getFullYear()} Custom Digital Screen Printing LLC. All Rights Reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
