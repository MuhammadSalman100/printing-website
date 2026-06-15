import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react';

export default function Lightbox({ isOpen, onClose, images, currentIndex, setCurrentIndex }) {
  
  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === 'Right') handleNext();
      if (e.key === 'ArrowLeft' || e.key === 'Left') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentItem = images[currentIndex];
  const isVideo = currentItem.src && (currentItem.src.endsWith('.mp4') || currentItem.src.endsWith('.mov') || currentItem.isVideo);

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between items-center p-4 md:p-8"
      >
        {/* Top Control Bar */}
        <div className="w-full flex justify-between items-center text-white z-10 py-2">
          <div className="flex flex-col text-left">
            <span className="text-brand-yellow font-display font-bold text-xs uppercase tracking-widest">
              {currentItem.category || 'Project Detail'}
            </span>
            <h3 className="text-lg font-semibold tracking-wide font-sans mt-0.5">
              {currentItem.title || 'Custom Digital Screen Printing Project'}
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-xs font-mono">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-black transition-colors flex items-center justify-center cursor-pointer text-white"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Main Media Container */}
        <div className="relative flex-1 w-full flex items-center justify-center my-4 max-h-[80vh]">
          {/* Navigation Controls - Desktop Left */}
          <button
            onClick={handlePrev}
            className="absolute left-2 md:left-6 w-12 h-12 rounded-full bg-white/5 hover:bg-brand-yellow hover:text-brand-black transition-all duration-300 flex items-center justify-center cursor-pointer text-white z-20 hover:scale-105 border border-white/10"
            aria-label="Previous Item"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Animated Media Block */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative select-none max-w-full max-h-full flex items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {isVideo ? (
              <video
                src={currentItem.src}
                controls
                autoPlay
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />
            ) : (
              <img
                src={currentItem.src}
                alt={currentItem.title || ''}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/10 select-none pointer-events-none"
              />
            )}
          </motion.div>

          {/* Navigation Controls - Desktop Right */}
          <button
            onClick={handleNext}
            className="absolute right-2 md:right-6 w-12 h-12 rounded-full bg-white/5 hover:bg-brand-yellow hover:text-brand-black transition-all duration-300 flex items-center justify-center cursor-pointer text-white z-20 hover:scale-105 border border-white/10"
            aria-label="Next Item"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Thumbnail Bottom Bar */}
        <div className="w-full flex justify-center gap-2 overflow-x-auto py-2 no-scrollbar z-10 max-w-3xl">
          {images.map((img, idx) => {
            const isThumbVideo = img.src && (img.src.endsWith('.mp4') || img.src.endsWith('.mov') || img.isVideo);
            return (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`relative flex-shrink-0 w-14 h-10 rounded overflow-hidden border-2 transition-all ${
                  currentIndex === idx ? 'border-brand-yellow scale-105 shadow-md shadow-brand-yellow/30' : 'border-transparent opacity-40 hover:opacity-100'
                }`}
              >
                {isThumbVideo ? (
                  <div className="w-full h-full bg-brand-dark flex items-center justify-center text-brand-yellow">
                    <Play size={14} fill="currentColor" />
                  </div>
                ) : (
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
