import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import Banner from '../components/Banner';
import Items from '../components/Items';

export default function CustomerView({ products }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // 📋 Dynamically extract unique categories from your database products
  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  // 🧭 Helper function to handle smooth scrolling to sections
  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative">
      
      {/* 🧭 NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 border-b border-slate-200 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl tracking-tight text-blue-900">
            Om Sai Agency
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <button onClick={() => scrollToSection('products')} className="hover:text-blue-900 transition-colors">Product</button>
            <button onClick={() => scrollToSection('categories-section')} className="hover:text-blue-900 transition-colors">Category</button>
            <button onClick={() => scrollToSection('about-footer')} className="hover:text-blue-900 transition-colors">About</button>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center md:hidden">
            <button className="p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 shadow-lg absolute w-full left-0 z-50">
            <button 
              onClick={() => scrollToSection('products')} 
              className="block w-full text-left py-2 text-slate-700 font-medium border-b border-slate-100"
            >
              Product
            </button>
            <button 
              onClick={() => scrollToSection('categories-section')} 
              className="block w-full text-left py-2 text-slate-700 font-medium border-b border-slate-100"
            >
              Category
            </button>
            <button 
              onClick={() => scrollToSection('about-footer')} 
              className="block w-full text-left py-2 text-slate-700 font-medium border-b border-slate-100"
            >
              About
            </button>
          </div>
        )}
      </header>

      {/* 🏞️ STACKED BANNERS CONTAINER */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col gap-2">
        <HeroBanner />
        <Banner />
      </div>

      {/* 📦 3-IN-1 UNIFIED QUICK LINKS CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* 📸 LEFT SIDE: Instagram Recent Post Image Card */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-64 md:h-80">
            <h4 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-2">Recent from Instagram</h4>
            <div className="w-full flex-1 rounded-xl overflow-hidden bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=800" 
                alt="Recent Instagram Post" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* RIGHT SIDE CONTAINER: Mobile par compact buttons, desktop par dashboard boxes */}
          <div className="flex flex-col gap-3 md:gap-4 md:h-80 justify-between">
            
            {/* 🗺️ MAP BUTTON / CARD */}
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="md:flex-1 bg-white p-3.5 md:p-4 rounded-xl md:rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div className="text-left max-w-[80%]">
                {/* Mobile par descriptions hide ho jayengi */}
                <span className="hidden md:inline-block text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider mb-0.5">
                  Location
                </span>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                  Visit Our Store <span className="md:hidden font-normal text-xs text-slate-500">— Get Directions</span>
                </h3>
                <p className="hidden md:block text-xs text-slate-500 line-clamp-2 mt-0.5">
                  Get directions and navigate directly to our wholesale hub.
                </p>
              </div>
              <span className="text-xl md:text-2xl bg-slate-50 p-2 md:p-2.5 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0">📍</span>
            </a>

            {/* 📸 INSTAGRAM FOLLOW BUTTON / CARD */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="md:flex-1 bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] md:bg-gradient-to-tr p-3.5 md:p-4 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md hover:opacity-95 transition-all flex items-center justify-between text-white group"
            >
              <div className="text-left max-w-[80%]">
                {/* Mobile par descriptions hide ho jayengi */}
                <span className="hidden md:inline-block text-[9px] font-bold bg-white/20 px-2 py-0.5 rounded uppercase tracking-wider mb-0.5">
                  Social Media
                </span>
                <h3 className="text-sm font-bold tracking-wide truncate">
                  Follow Us on Instagram <span className="md:hidden font-normal text-xs text-white/80">— @who_anubhavs</span>
                </h3>
                <p className="hidden md:block text-xs text-white/80 line-clamp-2 mt-0.5">
                  Stay updated with our latest commercial stocks and deals.
                </p>
              </div>
              <span className="text-xl md:text-2xl bg-white/10 p-2 md:p-2.5 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0">📸</span>
            </a>

          </div>

        </div>
      </section>

      {/* 🏷️ CATEGORIES PILL BAR SECTION */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 pt-6 scroll-mt-24">
        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-3">Browse Categories</h3>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 snap-start shadow-sm border ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 📦 PRODUCTS LISTINGS GRID */}
      <Items products={products} selectedCategory={selectedCategory} />

      {/* BRAND AFFILIATIONS */}
      <section className="bg-white border-y border-slate-200 py-12 px-4 text-center">
        <h3 className="text-sm font-bold text-slate-400 tracking-wider uppercase mb-6">Our Affiliated Companies</h3>
        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap text-lg font-black text-slate-300 select-none">
          <span className="text-red-500/80 font-serif">AMUL</span>
          <span className="text-blue-900/80 tracking-widest">VEEBA</span>
          <span className="text-green-700 font-bold bg-green-50 px-3 py-1 rounded-md border border-green-200 text-sm">Haritos</span>
        </div>
      </section>

      {/* 🏢 CONTACT INFO & ABOUT FOOTER */}
      <footer id="about-footer" className="bg-slate-900 text-slate-400 text-xs py-12 px-6 text-center border-t border-slate-800 space-y-4 scroll-mt-24">
        <div className="max-w-md mx-auto space-y-2">
          <h4 className="text-sm font-bold text-white tracking-wide">About Om Sai Agency</h4>
          <p className="text-slate-400 leading-relaxed">
            Your trusted B2B supply partner delivering high-quality commercial provisions, dairy products, and culinary ingredients directly to your commercial food outlets and retail enterprises.
          </p>
        </div>
        <div className="w-16 h-[1px] bg-slate-800 mx-auto"></div>
        <div className="space-y-1 font-medium">
          <p>📍 Near Mishra Colony, Quazipura Railway Crossing, Ballia U.P.</p>
          <p> ✉ email@yourritos.com</p>
          <p>📞 +917050214839</p>
        </div>
      </footer>

      {/* FIXED WHATSAPP INTERFACE */}
      <a 
        href="https://wa.me/917050214839" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm transition-transform hover:scale-105"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 448 512" 
          className="w-5 h-5 fill-white"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
        <span>WhatsApp</span>
      </a>

    </div>
  );
}