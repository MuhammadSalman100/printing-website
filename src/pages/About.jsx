import { motion } from 'framer-motion';
import { Star, Image, Scissors, Gem, ThumbsUp, MapPin } from 'lucide-react';
import { ASSETS } from '../config/assets';

export default function About({ setCurrentPage }) {
  return (
    <div className="w-full bg-[#f8f9fa] text-brand-black overflow-hidden">
      
      {/* 1. HERO BANNER */}
      <section className="relative h-[35vh] min-h-[250px] w-full flex items-center justify-center bg-brand-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${ASSETS.about.heroBackground}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/80 z-10" />

        <div className="relative z-20 text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-black font-display tracking-tight uppercase">
            About Us
          </h1>
          <nav className="flex justify-center items-center gap-2 mt-4 text-xs font-semibold tracking-widest font-display uppercase">
            <button 
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="text-gray-400 hover:text-brand-yellow transition-colors"
            >
              Home
            </button>
            <span className="text-gray-600">/</span>
            <span className="text-brand-yellow">About Us</span>
          </nav>
        </div>
      </section>

      {/* 2. STORY SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Story & Features */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 mb-6 leading-tight">
              About Us
            </h2>
            <div className="text-gray-600 space-y-4 text-base mb-8">
              <p className="font-semibold text-lg text-brand-blue">
                At Custom Digital Screen Printing, we specialize in high-quality custom apparel and promotional products for businesses, teams, events, and brands.
              </p>
              <p>
                With 6 years of experience in the custom printing industry, we are committed to delivering professional work, fast turnaround times, and excellent customer service.
              </p>
            </div>

            {/* We Offer Grid */}
            <div className="mb-8 bg-gray-50 border border-gray-100 p-6 rounded-xl text-left">
              <h4 className="font-display font-black text-sm text-brand-black uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">We Offer:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-600 text-sm font-semibold">
                <li className="flex items-center gap-2"><span>✔️</span> Screen Printing</li>
                <li className="flex items-center gap-2"><span>✔️</span> Embroidery</li>
                <li className="flex items-center gap-2"><span>✔️</span> T-Shirts &amp; Hoodies</li>
                <li className="flex items-center gap-2"><span>✔️</span> Polo Shirts</li>
                <li className="flex items-center gap-2"><span>✔️</span> Caps &amp; Beanies</li>
                <li className="flex items-center gap-2"><span>✔️</span> Yard Signs</li>
                <li className="flex items-center gap-2"><span>✔️</span> Business Cards</li>
                <li className="flex items-center gap-2"><span>✔️</span> Stickers &amp; Magnets</li>
                <li className="flex items-center gap-2 md:col-span-2"><span>✔️</span> And Much More!</li>
              </ul>
            </div>

            <div className="space-y-2 mb-10 text-sm font-black text-brand-blue flex flex-col items-start">
              <span className="flex items-center gap-2">💯 100% Recommended</span>
              <span className="flex items-center gap-2">📍 Serving California &amp; surrounding areas</span>
              <span className="text-gray-400 font-normal italic mt-2">Thank you for supporting our small business!</span>
            </div>
          </motion.div>

          {/* Right Column: Floating Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center items-center"
          >
            <img 
              src={ASSETS.images.magazineMockup} 
              alt="Custom Digital Screen Printing Mockup"
              className="w-full max-w-md object-contain animate-float"
            />
          </motion.div>

        </div>
      </section>

      {/* 3. MISSION SECTION */}
      <section className="py-20 bg-brand-black text-white relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url('${ASSETS.images.shapeAsset17}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/90 z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
          <span className="text-brand-yellow font-display font-black text-xs uppercase tracking-widest mb-2 inline-block">
            Our Values
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display text-white tracking-tight mb-6 uppercase">
            Our Mission
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-semibold">
            Our mission is to help businesses stand out with professional custom products that represent their brand with quality and style.
          </p>
        </div>
      </section>

      {/* 4. VISIT US SECTION */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Map Left */}
          <div className="w-full h-[350px] md:h-[450px] rounded-xl overflow-hidden shadow-2xl border-4 border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.138407338573!2d-122.2464733!3d38.114777400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808573df21051515%3A0xe5108098c764b8bb!2s1740%20Broadway%20St%2C%20Vallejo%2C%20CA%2094589!5e0!3m2!1sen!2sus!4v1718220000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="California Service Area"
            />
          </div>

          {/* Details Right */}
          <div className="text-left">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Visit Us
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 mb-8 uppercase">
              Come and Visit Us
            </h2>
            
            <div className="flex gap-4 items-start bg-gray-50 border border-gray-100 p-6 rounded-xl shadow-sm">
              <div className="bg-brand-blue text-white p-3 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-display font-black text-lg text-brand-black uppercase tracking-wider">Location</h4>
                <p className="text-gray-600 mt-2 text-sm md:text-base leading-relaxed font-semibold">
                  Serving California &amp; surrounding areas
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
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

    </div>
  );
}
