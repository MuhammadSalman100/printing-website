import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import { ASSETS } from '../config/assets';

export default function Gallery({ setCurrentPage }) {
  const [filter, setFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const galleryItems = ASSETS.gallery.items;

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const openLightbox = (index) => {
    // Map index from filtered list to its index in filtered list
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full bg-[#f8f9fa] text-brand-black overflow-hidden">
      
      {/* 1. HERO BANNER */}
      <section className="relative h-[35vh] min-h-[250px] w-full flex items-center justify-center bg-brand-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${ASSETS.gallery.heroBackground}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/85 z-10" />

        <div className="relative z-20 text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-black font-display tracking-tight uppercase">
            Our Portfolio
          </h1>
          <nav className="flex justify-center items-center gap-2 mt-4 text-xs font-semibold tracking-widest font-display uppercase">
            <button 
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="text-gray-400 hover:text-brand-yellow transition-colors"
            >
              Home
            </button>
            <span className="text-gray-600">/</span>
            <span className="text-brand-yellow">Gallery</span>
          </nav>
        </div>
      </section>

      {/* 2. GALLERY GRID SECTION */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Our Projects
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 mb-2 uppercase">
              Latests Projects
            </h2>
            <p className="text-brand-blue font-display font-bold text-sm tracking-wider uppercase">
              At The Point When Quality Truly Matters
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'embroidery', label: 'Embroidery' },
              { id: 'printing', label: 'Printing' },
              { id: 'video', label: 'Videos' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-6 py-2.5 rounded font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
                  filter === btn.id 
                    ? 'bg-brand-blue text-white shadow-md' 
                    : 'bg-[#f8f9fa] text-gray-600 hover:bg-gray-100 hover:text-brand-black'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div 
            layout 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                const isVideo = item.isVideo || item.src.endsWith('.mp4');
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={item.src}
                    onClick={() => openLightbox(index)}
                    className="relative aspect-[9/16] rounded-xl overflow-hidden shadow-md cursor-pointer group bg-brand-dark border border-gray-100"
                  >
                    {isVideo ? (
                      <div className="w-full h-full relative">
                        <video 
                          src={item.src} 
                          muted 
                          playsInline 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-colors group-hover:bg-black/60">
                          <div className="bg-brand-yellow text-brand-black p-3.5 rounded-full shadow-lg transform transition-transform group-hover:scale-110">
                            <Play size={20} fill="currentColor" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <img 
                          src={item.src} 
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                          <span className="text-xs font-display font-black uppercase tracking-widest text-brand-yellow text-center border-b-2 border-brand-yellow pb-1">
                            {item.title}
                          </span>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section className="py-20 bg-brand-black text-white text-center relative border-t border-brand-blue/30">
        <div className="absolute inset-0 bg-[#0d0d0d]/95 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-brand-yellow font-display font-black text-xs uppercase tracking-widest mb-4 inline-block">
            Get Started
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display text-white tracking-tight mb-8 uppercase leading-tight">
            Quality isn’t a demonstration, it is a propensity
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => { setCurrentPage('services'); window.scrollTo(0, 0); }}
              className="bg-brand-blue hover:bg-brand-blue-hover text-white px-8 py-4 rounded-lg font-display font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg"
            >
              Our Services
            </button>
            <button 
              onClick={() => { setCurrentPage('contact'); window.scrollTo(0, 0); }}
              className="bg-transparent hover:bg-white/10 text-white border-2 border-white/20 hover:border-white px-8 py-4 rounded-lg font-display font-bold text-sm tracking-wider uppercase transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox details */}
      <Lightbox 
        images={filteredItems}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        currentIndex={lightboxIndex}
        setCurrentIndex={setLightboxIndex}
      />

    </div>
  );
}
