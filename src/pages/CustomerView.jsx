import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, MessageSquare } from 'lucide-react';
import Banner from '../components/Banner';
import Items from '../components/Items';

export default function CustomerView({ products }) {
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative">
      {/* NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 border-b border-slate-200 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl tracking-tight text-blue-900">Om Sai Agency</Link>

          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#home" className="hover:text-blue-900">Home</a>
            <a href="#products" className="hover:text-blue-900">Product</a>
          </nav>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 text-slate-500 cursor-pointer" />
            <button className="relative p-2 text-slate-600 hover:text-blue-900" onClick={() => setCartCount(c => c + 1)}>
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute top-0 right-0 bg-emerald-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Cart</span>
            <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile View Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 shadow-lg absolute w-full left-0">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 text-slate-700 font-medium">Home</a>
            <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 text-slate-700 font-medium">Product</a>
            <Link to="/admin" className="block py-1 text-emerald-600 font-bold">Admin Panel</Link>
          </div>
        )}
      </header>

      {/* MODULAR COMPONENT BLOCKS */}
      <Banner />
      <Items products={products} onAddToCart={() => setCartCount(c => c + 1)} />

      {/* BRAND AFFILIATIONS */}
      <section className="bg-white border-y border-slate-200 py-12 px-4 text-center">
        <h3 className="text-sm font-bold text-slate-400 tracking-wider uppercase mb-6">Our Affiliated Companies</h3>
        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap text-lg font-black text-slate-300 select-none">
          <span className="text-red-500/80 font-serif">AMUL</span>
          <span className="text-blue-900/80 tracking-widest">VEEBA</span>
          <span className="text-green-700 font-bold bg-green-50 px-3 py-1 rounded-md border border-green-200 text-sm">Haritos</span>
        </div>
      </section>

      {/* CONTACT INFO FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 px-4 text-center border-t border-slate-800 space-y-2">
        <p>📍 115 Sensor Street Road, Balsisar, CA 92378</p>
        <p>✉ email@yourritos.com</p>
      </footer>

      {/* FIXED WHATSAPP INTERFACE */}
      <a href="https://wa.me/917050214839" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm transition-transform hover:scale-105">
        <MessageSquare className="w-5 h-5 fill-white stroke-[#25D366]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}