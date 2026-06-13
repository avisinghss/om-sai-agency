import React from 'react';

export default function Items({ products, onAddToCart }) {
  return (
    <section id="products" className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">Recommended for You</h2>
      
      {products.length === 0 ? (
        <p className="text-slate-400 text-sm italic">
          No items available at the moment. Add products via the admin panel!
        </p>
      ) : (
        <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 pb-4 md:pb-0 snap-x snap-mandatory scrollbar-none">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-2xl border border-slate-200 p-4 min-w-[280px] sm:min-w-[320px] md:min-w-0 snap-start flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative rounded-xl overflow-hidden bg-slate-100 h-48 mb-4">
                  <img 
                    src={product.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600"} 
                    alt={product.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-2 mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4 h-8">{product.description}</p>
              </div>
              
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block leading-none">Price</span>
                  <span className="text-lg font-bold text-slate-900">
                    {product.price.startsWith('₹') ? product.price : `₹${product.price}`}
                  </span>
                </div>
                <button 
                  onClick={onAddToCart} 
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}