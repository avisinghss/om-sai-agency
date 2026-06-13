import React from 'react';

export default function HeroBanner() {
  // 🔗 Aapka image link bilkul sahi hai
  const imageUrl = "https://www.image2url.com/r2/default/images/1781375065248-1e1def6b-670e-4d44-8aa1-03ff9156cea1.png";

  return (
    <div 
      // 🛠️ mx-4 (mobile par side margin) aur sm:mx-0 (agar badi screen par layout auto-manage ho rha ho)
      // Aap total control ke liye niche diye gaye responsive classes use kariye:
      className="mx-4 sm:mx-6 md:mx-8 rounded-2xl shadow-md mb-8 bg-cover bg-center bg-no-repeat block transition-all duration-300"
      style={{ 
        backgroundImage: `url('${imageUrl}')`,
        // 📐 Explicit height setup taaki component crash na ho
        height: '300px', 
        minHeight: '220px' 
      }}
    >
      {/* Dark tint overlay layer */}
      <div className="w-full h-full bg-black/10 rounded-2xl flex items-center p-6 sm:p-12">
        {/* Agat text overlay lagana ho toh yahan likhein */}
      </div>
    </div>
  );
}