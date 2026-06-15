import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Upload, CheckCircle2, File, Trash2 } from 'lucide-react';
import { ASSETS } from '../config/assets';

export default function Contact({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Screen Printing',
    message: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const services = [
    'Screen Printing',
    'Custom Embroidery',
    'Business Cards',
    'Banners & Signs',
    'Vehicle Wraps',
    'Stickers & Decals',
    'Graphic Design Layout',
    'Other specialty print'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const maxSize = 25 * 1024 * 1024; // 25MB
    if (file.size > maxSize) {
      alert("File size exceeds 25MB. Please compress your files or share a cloud link in the message field.");
      return;
    }
    setSelectedFile(file);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setSelectedFile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="w-full bg-[#f8f9fa] text-brand-black overflow-hidden">
      
      {/* 1. HERO BANNER */}
      <section className="relative h-[35vh] min-h-[250px] w-full flex items-center justify-center bg-brand-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${ASSETS.contact.heroBackground}')` }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/80 z-10" />

        <div className="relative z-20 text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-black font-display tracking-tight uppercase">
            Contact Us
          </h1>
          <nav className="flex justify-center items-center gap-2 mt-4 text-xs font-semibold tracking-widest font-display uppercase">
            <button 
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="text-gray-400 hover:text-brand-yellow transition-colors"
            >
              Home
            </button>
            <span className="text-gray-600">/</span>
            <span className="text-brand-yellow">Contact</span>
          </nav>
        </div>
      </section>

      {/* 2. VISIT US & CONTACT CARDS */}
      <section className="py-24 bg-white text-brand-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Come and Visit Us
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-brand-black mt-6 mb-2 uppercase">
              Contact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone Card */}
            <div className="bg-[#f8f9fa] border border-gray-100 p-8 rounded-xl text-center flex flex-col items-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-blue text-white p-4 rounded-full mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-display font-black text-base uppercase tracking-wider text-brand-black mb-2">Phone</h3>
              <a href="tel:7073653627" className="text-xl font-bold text-brand-blue hover:text-brand-yellow transition-colors">
                (707) 365-3627
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-[#f8f9fa] border border-gray-100 p-8 rounded-xl text-center flex flex-col items-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-blue text-white p-4 rounded-full mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-display font-black text-base uppercase tracking-wider text-brand-black mb-2">Email</h3>
              <a href="mailto:Luis1amezcua@gmail.com" className="text-lg font-bold text-brand-blue hover:text-brand-yellow transition-colors break-all">
                Luis1amezcua@gmail.com
              </a>
            </div>

            {/* Address Card */}
            <div className="bg-[#f8f9fa] border border-gray-100 p-8 rounded-xl text-center flex flex-col items-center shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-brand-blue text-white p-4 rounded-full mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="font-display font-black text-base uppercase tracking-wider text-brand-black mb-2">Workshop</h3>
              <p className="text-gray-600 font-bold leading-relaxed text-sm md:text-base">
                1740 Broadway St,<br />Vallejo, CA 94589
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FORM & MAP TIMELINE */}
      <section className="py-24 bg-[#f8f9fa] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Form Side (7 columns) */}
          <div className="lg:col-span-7 text-left">
            <span className="text-brand-blue font-display font-black text-sm uppercase tracking-widest border-b-2 border-brand-yellow pb-1">
              Get In Touch
            </span>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base mt-6 mb-10">
              Whether you’re looking to create custom apparel for a corporate event, sports team, or personal project, Custom Digital Screen Printing is here to help. Contact us today and let’s start creating something amazing together!
            </p>

            {/* Quote Form */}
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-gray-100"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Your Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Company Name</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Service Needed</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue cursor-pointer"
                    >
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Message &amp; Project Description</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full bg-[#f8f9fa] border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                    ></textarea>
                  </div>

                  {/* Drag and Drop File Zone */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-black text-gray-500 mb-2 font-display">Vector Artwork / Logo File (Max 25MB)</label>
                    <div 
                      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                        dragActive ? 'border-brand-blue bg-brand-blue/5' : 'border-gray-300 hover:border-brand-blue bg-[#f8f9fa]'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById('artwork-file-input').click()}
                    >
                      <input 
                        id="artwork-file-input"
                        type="file" 
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.ai,.eps,.png,.jpg,.jpeg,.svg"
                      />
                      <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                      <p className="text-sm font-semibold text-gray-700">Drag and drop file here, or click to browse</p>
                      <p className="text-xs text-gray-500 mt-1">Supports PDF, AI, EPS, SVG, PNG, JPG (up to 25MB)</p>
                    </div>

                    {/* File preview */}
                    <AnimatePresence>
                      {selectedFile && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="mt-4 bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2 overflow-hidden">
                            <File className="text-brand-blue shrink-0" size={18} />
                            <span className="text-sm font-semibold text-gray-700 truncate">{selectedFile.name}</span>
                            <span className="text-xs text-gray-500">({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)</span>
                          </div>
                          <button 
                            type="button" 
                            onClick={removeFile}
                            className="text-gray-400 hover:text-red-500 p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white py-4 rounded font-display font-black text-sm uppercase tracking-widest transition-colors duration-300 shadow-md"
                  >
                    Send Message
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-gray-100 p-10 rounded-2xl shadow-xl text-center space-y-6 flex flex-col items-center"
                >
                  <CheckCircle2 className="text-green-500" size={64} />
                  <div>
                    <h3 className="font-display font-black text-2xl text-brand-black uppercase tracking-wider mb-2">Quote Sent</h3>
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                      Thank you for contacting Custom Digital Screen Printing LLC. Our graphic engineers are reviewing your message and files. We will be in touch with pricing details within 1 business day.
                    </p>
                  </div>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="bg-brand-blue hover:bg-brand-blue-hover text-white px-8 py-3 rounded font-display font-bold text-xs uppercase tracking-widest transition-colors"
                  >
                    Submit Another Quote
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Map Side (5 columns) */}
          <div className="lg:col-span-5 w-full h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white">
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

        </div>
      </section>

      {/* 4. CTA SECTION */}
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
              onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              className="bg-transparent hover:bg-white/10 text-white border-2 border-white/20 hover:border-white px-8 py-4 rounded-lg font-display font-bold text-sm tracking-wider uppercase transition-all duration-300"
            >
              Back Home
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
