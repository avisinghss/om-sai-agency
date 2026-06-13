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
        /* 🚀 FIXED GRID: Mobile par 2 columns, tablet par 3, desktop par 4. No more horizontal slider! */
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <div 
              key={product.id} 
              /* 🛠️ min-w-[280px] aur snap-start ko hata diya taaki card columns ke size ke mutabik chota ho sake */
              className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                {/* Image Container */}
                <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-square mb-4">
                  <img 
                    src={product.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600"} 
                    alt={product.name} 
                    /* 💡 object-contain se Veeba/Amul products ke dabbe stretch ya katenge nahi */
                    className="w-full h-full object-contain p-2" 
                  />
                </div>
                
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider block w-max">
                  {product.category}
                </span>
                
                {/* Titles & Description with responsive size */}
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-2 mb-1 line-clamp-2 min-h-[40px]">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4 h-8">{product.description}</p>
              </div>
              
              {/* Bottom Section: Price + Add To Cart Button */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 block leading-none font-medium mb-1">Price</span>
                  <span className="text-sm sm:text-lg font-black text-slate-900">
                    {product.price.toString().startsWith('₹') ? product.price : `₹${product.price}`}
                  </span>
                </div>
                
                {/* 🛒 Add to cart button integrated smoothly */}
                {/* <button 
                  onClick={() => onAddToCart(product)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-3 rounded-xl transition-colors w-full sm:w-auto text-center"
                >
                  Add to Cart
                </button> */}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}