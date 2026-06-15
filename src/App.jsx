import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import { ASSETS } from './config/assets';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Page title dynamic SEO update & dynamic favicon rerouting
  useEffect(() => {
    const pageTitles = {
      home: "Printing & Embroidery Services Vallejo • El Heredero Printing LLC",
      about: "About Our Vallejo Print Shop • El Heredero Printing LLC",
      services: "Embroidery, Sublimation & Decals • El Heredero Printing LLC",
      gallery: "Our Custom Print Portfolio Showcase • El Heredero Printing LLC",
      contact: "Get a Free Printing Estimate Vallejo • El Heredero Printing LLC"
    };
    document.title = pageTitles[currentPage] || "El Heredero Printing LLC";

    // Set the favicon dynamically
    const faviconLink = document.querySelector("link[rel~='icon']");
    if (faviconLink) {
      faviconLink.href = ASSETS.favicon;
    } else {
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.href = ASSETS.favicon;
      document.head.appendChild(newLink);
    }
  }, [currentPage]);

  // Page content rendering with transition configuration
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About setCurrentPage={setCurrentPage} />;
      case 'services':
        return <Services setCurrentPage={setCurrentPage} />;
      case 'gallery':
        return <Gallery setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 15
    },
    in: {
      opacity: 1,
      y: 0
    },
    out: {
      opacity: 0,
      y: -15
    }
  };

  const pageTransition = {
    type: "tween",
    ease: "easeInOut",
    duration: 0.35
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f8f9fa] text-brand-black selection:bg-brand-blue selection:text-white">
      {/* Navigation Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content Area with Transitions */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
