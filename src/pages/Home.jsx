import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Image, Scissors, Gem, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import { ASSETS } from '../config/assets';

// Counter Component for Stats Section
function Counter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value.replace(/[,+]/g, ''));
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / (totalMiliseconds / incrementTime));
        if (start >= end) {
          clearInterval(timer);
          start = end;
        }
        setCount(start);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <span ref={ref} className="font-display font-extrabold text-4xl md:text-5xl text-brand-yellow">
      {formatNumber(count)}{suffix}
    </span>
  );
}

export default function Home({ setCurrentPage }) {
  // Slideshow backgrounds for "How It Works"
  const howItWorksSlides = ASSETS.home.howItWorksSlides;
  const [activeHowItWorksSlide, setActiveHowItWorksSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHowItWorksSlide((prev) => (prev + 1) % howItWorksSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Slideshow backgrounds for "Why Choose Us"
  const whyChooseUsSlides = ASSETS.home.whyChooseUsSlides;
  const [activeWhyChooseUsSlide, setActiveWhyChooseUsSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWhyChooseUsSlide((prev) => (prev + 1) % whyChooseUsSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Project photos for homepage gallery
  const projectPhotos = ASSETS.home.projectPhotos;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full bg-[#f8f9fa] text-brand-black overflow-hidden">
      
      {/* 1. HERO & ABOUT US COMBINED SECTION */}
      <section className="relative w-full min-h-[90vh] py-20 flex items-center justify-center bg-brand-black text-white">
        {/* Looping Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            src={ASSETS.videos.heroBackground}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[#0d0d0d]/85 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Welcome Video & Brand Heading */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start text-left"
          >
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", delay: 0.1 }}
              className="text-brand-yellow font-display font-black text-sm uppercase tracking-widest bg-brand-yellow/10 border border-brand-yellow/30 px-4 py-1.5 rounded-full mb-4"
            >
              Welcome to
            </motion.span>
            <h1 className="text-white text-5xl md:text-7xl font-black font-display tracking-tight leading-none mb-2">
              El Heredero<br />
              <span className="text-brand-yellow">Printing LLC</span>
            </h1>
            <p className="text-gray-300 font-display font-bold text-lg md:text-xl uppercase tracking-widest mb-6">
              Services in Vallejo
            </p>
            
            {/* Review Badge */}
            <div className="flex items-center gap-3 bg-brand-dark/80 border border-gray-800 p-3 rounded-lg mb-8 shadow-lg">
              <div className="flex items-center text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" className="shrink-0" />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-200">2000+ reviews</span>
            </div>

            {/* Video widget player */}
            <div className="w-full max-w-lg aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-brand-blue/30 relative bg-brand-black">
              <video
                src={ASSETS.videos.heroSide}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: About Us & Story & Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-left lg:pt-10"
          >
            <span className="text-brand-yellow font-display font-black text-xs uppercase tracking-widest mb-2">
              About Us
            </span>
            
            {/* Magazine floating image */}
            <div className="w-full flex justify-center lg:justify-start mb-6">
              <img 
                src={ASSETS.images.magazineMockup} 
                alt="El Heredero Mockups" 
                className="h-44 md:h-52 object-contain animate-float"
              />
            </div>

            <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-white mb-6 leading-tight">
              Your Premier Printing &amp; Embroidery Service in Vallejo
            </h2>
            <div className="text-gray-300 space-y-4 text-sm md:text-base leading-relaxed mb-10">
              <p>
                At El Heredero, we are dedicated to providing top-tier printing and embroidery services that meet your every need. With over five years of industry experience, we’ve built a reputation for excellence, delivering high-quality custom solutions for businesses, teams, and individuals across Vallejo and beyond.
              </p>
              <p>
                Whether you're looking to create custom t-shirts for a special event, professional embroidery for your company's uniforms, or unique printed items for your next promotional campaign, we've got you covered. Our commitment to quality, affordability, and exceptional customer service sets us apart from the rest.
              </p>
            </div>

            {/* 2x2 Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Variety Size", icon: Image, anim: "bounceInLeft" },
                { title: "Free Cutting", icon: Scissors, anim: "bounceInDown" },
                { title: "Best Quality", icon: Gem, anim: "bounceInUp" },
                { title: "Trusted Service", icon: ThumbsUp, anim: "bounceInRight" }
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: i * 0.15 }}
                  className="bg-brand-dark/40 border border-gray-800 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:border-brand-yellow/30 transition-colors group"
                >
                  <f.icon className="text-brand-yellow mb-2 group-hover:scale-110 transition-transform" size={28} />
                  <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">{f.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. HOW IT WORKS SECTION (SLIDESHOW) */}
      <section className="relative py-24 flex items-center justify-center bg-brand-black text-white overflow-hidden min-h-[500px]">
        {/* Slideshow background */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHowItWorksSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.45, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${howItWorksSlides[activeHowItWorksSlide]}')` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[#0d0d0d]/85 z-10" />
        </div>

        <div className="relative z-20 max-w-3xl mx-auto px-4 text-center">
          <span className="text-brand-yellow font-display font-black text-xs uppercase tracking-widest mb-2 inline-block">
            How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white mb-2 uppercase">
            Your One-Stop Printing Arrangement
          </h2>
          <p className="text-brand-yellow font-display font-bold text-sm tracking-wider uppercase mb-12">
            Our Simple Process for Your Custom Prints
          </p>

          {/* Steps Timeline (Vertical Progress Bars) */}
          <div className="space-y-6 text-left">
            {[
              { step: "Step 1", label: "Contact Us", percent: 25 },
              { step: "Step 2", label: "Choose Your Product & Design", percent: 50 },
              { step: "Step 3", label: "Proof & Approval", percent: 75 },
              { step: "Step 4", label: "Production & Delivery", percent: 100 }
            ].map((s, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-xs uppercase tracking-widest font-black font-display text-gray-300">
                  <span>{s.step} • {s.label}</span>
                  <span className="text-brand-yellow">{s.percent}%</span>
                </div>
                <div className="w-full h-3 bg-brand-dark/80 rounded-full overflow-hidden border border-gray-800">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.15 }}
                    className="h-full bg-brand-yellow rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="text-left">
              <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
                Our Services
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 uppercase">
                A Superior Method to Print
              </h2>
            </div>
            <button 
              onClick={() => { setCurrentPage('services'); window.scrollTo(0, 0); }}
              className="w-fit bg-brand-blue hover:bg-brand-blue-hover text-white px-6 py-3 rounded font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 shrink-0"
            >
              Get Started
            </button>
          </div>

          {/* 3 Columns Zoom cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ASSETS.home.servicesShowcase.map((srv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative h-[480px] rounded-xl overflow-hidden shadow-xl cursor-pointer group"
                onClick={() => { setCurrentPage('services'); window.scrollTo(0, 0); }}
              >
                {/* Background Card Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${srv.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-20 text-left flex flex-col justify-end h-full">
                  <h3 className="text-white font-display font-black text-xl md:text-2xl mb-2 group-hover:text-brand-yellow transition-colors leading-tight">
                    {srv.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                    {srv.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section className="py-24 bg-[#0d0d0d] text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-16">
          <span className="text-brand-yellow font-display font-black text-sm uppercase tracking-widest mb-2 inline-block">
            Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white uppercase leading-tight">
            At The Point When Quality Truly Matters
          </h2>
        </div>

        {/* 5 Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-3">
          {projectPhotos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => openLightbox(index)}
              className="relative aspect-[9/16] rounded-lg overflow-hidden shadow-lg cursor-pointer group bg-brand-dark"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3">
                <span className="text-xs font-display font-black uppercase tracking-widest text-brand-yellow text-center border-b-2 border-brand-yellow pb-1">
                  View Large
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="relative py-24 flex items-center justify-center bg-brand-black text-white overflow-hidden min-h-[600px]">
        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video 
            src={ASSETS.videos.testimonialsBackground}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-[#0c0c0c]/85 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="text-left">
              <span className="text-brand-yellow font-display font-black text-sm uppercase tracking-widest">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white mt-4 uppercase">
                Reviews From Clients
              </h2>
            </div>
            <button 
              onClick={() => { setCurrentPage('contact'); window.scrollTo(0, 0); }}
              className="w-fit bg-brand-blue hover:bg-brand-yellow hover:text-brand-black text-white px-6 py-3 rounded font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 shrink-0"
            >
              Contact
            </button>
          </div>

          {/* Testimonial Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ASSETS.home.testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-brand-dark/50 border border-gray-800 p-6 rounded-xl flex flex-col justify-between text-left relative overflow-hidden"
              >
                {/* Decorative Shape Badge */}
                <div className="absolute top-0 right-0 w-24 h-12 opacity-15 pointer-events-none">
                  <img src={ASSETS.images[t.badgeKey]} alt="" className="w-full h-full object-contain" />
                </div>

                <div>
                  <h4 className="font-display font-black text-brand-yellow text-lg mb-4 uppercase">"{t.title}"</h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {t.text}
                  </p>
                </div>

                {/* Profile Meta */}
                <div className="flex items-center gap-3 border-t border-gray-800 pt-4 mt-auto">
                  <img 
                    src={t.avatar} 
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-yellow/30"
                  />
                  <div>
                    <h5 className="font-display font-bold text-sm text-white">{t.name}</h5>
                    <p className="text-xs text-gray-500 font-semibold">{t.job}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image Slideshow with shape_Asset-15 */}
          <div className="relative w-full aspect-video md:aspect-[4/3] max-w-lg mx-auto rounded-xl overflow-hidden shadow-2xl bg-brand-dark">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWhyChooseUsSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${whyChooseUsSlides[activeWhyChooseUsSlide]}')` }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            
            {/* Overlapping floating shape */}
            <div className="absolute -bottom-4 -left-4 w-40 h-20 opacity-90 z-25 pointer-events-none animate-bounce" style={{ animationDuration: '6s' }}>
              <img 
                src={ASSETS.images.shapeAsset15} 
                alt="" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column: Copy & Counter Grid */}
          <div className="text-left">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Why Choose El Heredero?
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-brand-black mt-6 mb-8 uppercase leading-tight">
              Quality Craftsmanship, Custom Designs, &amp; Reliable Service
            </h2>

            {/* Counters grid */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <Counter value="5" suffix="+" />
                <p className="text-xs uppercase tracking-wider font-bold text-gray-500 font-display mt-2">Years Experience</p>
              </div>
              <div>
                <Counter value="15" suffix="+" />
                <p className="text-xs uppercase tracking-wider font-bold text-gray-500 font-display mt-2">Types of Services</p>
              </div>
              <div>
                <Counter value="2500" suffix="+" />
                <p className="text-xs uppercase tracking-wider font-bold text-gray-500 font-display mt-2">Completed Projects</p>
              </div>
              <div>
                <Counter value="100" suffix="%" />
                <p className="text-xs uppercase tracking-wider font-bold text-gray-500 font-display mt-2">Positive Reviews</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. CTA / SLOGAN SECTION */}
      <section className="py-20 bg-brand-black text-white relative border-t border-brand-blue/30 flex items-center justify-center text-center">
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

      {/* Lightbox for homepage showcase */}
      <Lightbox 
        images={projectPhotos} 
        isOpen={lightboxOpen} 
        onClose={() => setLightboxOpen(false)} 
        currentIndex={lightboxIndex} 
        setCurrentIndex={setLightboxIndex} 
      />

    </div>
  );
}
