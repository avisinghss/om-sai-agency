import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, MessageSquare } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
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

          {/* Mobile Hamburger Trigger (Now visible and clean) */}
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
            <Link to="/admin" className="block py-2 text-emerald-600 font-bold">Admin Panel</Link>
          </div>
        )}
      </header>

      {/* 🏞️ HERO BANNER */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <HeroBanner />
      </div>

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
      {/* We pass selectedCategory filter context directly into Items */}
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
        <p>✉ email@yourritos.com</p>
        <p>📞 +917050214839</p>
        </div>
      </footer>

      {/* FIXED WHATSAPP INTERFACE */}
      <a href="https://wa.me/917050214839" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm transition-transform hover:scale-105">
        <MessageSquare className="w-5 h-5 fill-white stroke-[#25D366]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}