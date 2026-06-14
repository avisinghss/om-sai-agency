import React from 'react';

export default function Items({ products, selectedCategory }) {
  
  // 🔍 Filter items based on what's tapped in the Category pill row
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 py-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">
        {selectedCategory === 'All' ? 'Recommended for You' : `${selectedCategory} Collection`}
      </h2>
      
      {filteredProducts.length === 0 ? (
        <p className="text-slate-400 text-sm italic py-4">
          No products listed under this category right now.
        </p>
      ) : (
        /* 📱 Flawless 2-column mobile vertical grid */
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                {/* Image Display */}
                <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-square mb-4">
                  <img 
                    src={product.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600"} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-2" 
                  />
                </div>
                
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider block w-max">
                  {product.category}
                </span>
                
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-2 mb-1 line-clamp-2 min-h-[40px]">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4 h-8">{product.description}</p>
              </div>
              
              {/* Clean Pricing section with NO Add to Cart elements */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block leading-none font-medium mb-1">Wholesale Price</span>
                  <span className="text-base sm:text-lg font-black text-slate-900">
                    {product.price.toString().startsWith('₹') ? product.price : `₹${product.price}`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}