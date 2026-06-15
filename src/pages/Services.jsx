import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { ASSETS } from '../config/assets';

export default function Services({ setCurrentPage }) {
  // FAQs State
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "What types of embroidery services do you offer?",
      a: "We offer a variety of embroidery services including custom embroidery for caps, polo shirts, cold hats, bands, pants, and more. If you have a specific item in mind, let us know, and we’ll work with you to provide the best solution for your needs."
    },
    {
      q: "Can you create custom designs for my printing needs?",
      a: "Yes, we can create custom designs for all your printing needs. Whether you need a new logo, custom banners, stickers, or designs for special events like weddings or birthdays, our talented design team can bring your vision to life."
    },
    {
      q: "How do I request a quote for a project?",
      a: "To request a quote, simply contact us via phone, email, or through our online form. Provide details about your project, including the type of service you need, quantity, and any specific design requirements. We’ll get back to you with pricing and additional information as soon as possible."
    },
    {
      q: "What is the turnaround time for orders?",
      a: "Turnaround times vary depending on the complexity and quantity of your order. Generally, we aim to complete most projects within 7-10 business days. For larger or more complex orders, we will provide an estimated timeline when you request a quote. Rush services are available for urgent needs."
    }
  ];

  // 21 custom services categorized
  const categories = [
    {
      name: "Embroidery Services",
      items: ASSETS.services.items.embroidery
    },
    {
      name: "Printing Services",
      items: ASSETS.services.items.printing
    },
    {
      name: "Specialty Printing Services",
      items: ASSETS.services.items.specialty
    },
    {
      name: "Vehicle Graphics",
      items: ASSETS.services.items.vehicle
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="w-full bg-[#f8f9fa] text-brand-black overflow-hidden">
      
      {/* 1. HERO BANNER */}
      <section className="relative h-[35vh] min-h-[250px] w-full flex items-center justify-center bg-brand-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url('${ASSETS.services.heroBackground}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/80 z-10" />

        <div className="relative z-20 text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-black font-display tracking-tight uppercase">
            Our Services
          </h1>
          <nav className="flex justify-center items-center gap-2 mt-4 text-xs font-semibold tracking-widest font-display uppercase">
            <button 
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="text-gray-400 hover:text-brand-yellow transition-colors"
            >
              Home
            </button>
            <span className="text-gray-600">/</span>
            <span className="text-brand-yellow">Services</span>
          </nav>
        </div>
      </section>

      {/* 2. SERVICES LIST */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl text-left mb-20">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Our Services
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 mb-6 uppercase">
              A Superior Method to Print
            </h2>
            <p className="text-gray-600 leading-relaxed text-base font-semibold">
              At Custom Digital Screen Printing, we offer a wide range of professional printing and embroidery services to meet your business or personal needs. From custom embroidery for apparel to eye-catching printed logos, we’ve got the tools, expertise, and passion to bring your ideas to life. Explore our comprehensive list of services below:
            </p>
          </div>

          {/* Group categories */}
          <div className="space-y-24">
            {categories.map((cat, catIdx) => (
              <div key={catIdx} className="text-left">
                <h3 className="font-display font-black text-2xl md:text-3xl text-brand-blue uppercase tracking-wider mb-8 border-b border-gray-200 pb-3 flex items-center gap-3">
                  <span className="h-6 w-1.5 bg-brand-yellow rounded-full"></span>
                  {cat.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {cat.items.map((srv, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="bg-[#f8f9fa] rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300 group flex flex-col h-full"
                    >
                      <div className="w-full aspect-[4/3] overflow-hidden bg-brand-black relative">
                        <img 
                          src={srv.img} 
                          alt={srv.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-between flex-grow">
                        <div>
                          <h4 className="font-display font-black text-base md:text-lg text-brand-black uppercase tracking-wider mb-2 group-hover:text-brand-blue transition-colors">
                            {srv.title}
                          </h4>
                          <p className="text-gray-500 text-sm leading-relaxed">
                            {srv.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PROCESS SECTION */}
      <section className="py-24 bg-brand-black text-white relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url('${ASSETS.images.shapeAsset15}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/90 z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
          <span className="text-brand-yellow font-display font-black text-xs uppercase tracking-widest mb-2 inline-block">
            Process
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display text-white tracking-tight mb-2 uppercase">
            Your One-Stop Printing Arrangement
          </h2>
          <p className="text-brand-yellow font-display font-bold text-xs tracking-wider uppercase mb-16">
            Our Simple Process for Your Custom Prints
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            {[
              { num: "01", title: "Contact Us", desc: "Reach out via phone, email, or webform with project requirements." },
              { num: "02", title: "Product & Design", desc: "Select matching blanks, embroidery styles, or decal formats." },
              { num: "03", title: "Proof & Approval", desc: "Review vectors and stitching layouts prior to printing presses." },
              { num: "04", title: "Production & Delivery", desc: "Industrial stitching, vinyl cuts, printing, and delivery." }
            ].map((p, i) => (
              <div key={i} className="bg-brand-dark/40 border border-gray-800 p-6 rounded-xl relative">
                <span className="font-display font-black text-brand-yellow text-3xl opacity-35 block mb-4">{p.num}</span>
                <h4 className="font-display font-black text-white text-base uppercase tracking-wider mb-2">{p.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQS SECTION */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              FAQs
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 uppercase">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center p-5 text-left font-display font-black text-sm md:text-base text-brand-black uppercase tracking-wider hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className="bg-brand-blue/10 text-brand-blue p-1.5 rounded-full">
                    <ChevronDown 
                      size={16} 
                      className={`transform transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} 
                    />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 pt-0 border-t border-gray-100 text-gray-600 text-sm md:text-base leading-relaxed text-left bg-gray-50/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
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
