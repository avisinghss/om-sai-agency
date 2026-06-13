import React from 'react';

export default function HeroBanner() {
  // 🔗 Aapka product design banner image link
  const imageUrl = "https://www.image2url.com/r2/default/images/1781375065248-1e1def6b-670e-4d44-8aa1-03ff9156cea1.png";

  return (
    <div className="w-full mx-auto px-4 sm:px-6 md:px-8 mb-6">
      <div 
        // 🚀 bg-contain se image kabhi nahi kategi aur aspect-video se image ka asli ratio mobile par barkarar rahega
        className="w-full rounded-2xl shadow-md bg-contain bg-center bg-no-repeat bg-[#1e2bf2] aspect-[16/9] md:h-[350px] md:aspect-auto transition-all duration-300"
        style={{ 
          backgroundImage: `url('${imageUrl}')`
        }}
      >
        {/* Transparent inner overlay wrapper */}
        <div className="w-full h-full rounded-2xl flex items-center p-6 sm:p-12">
          {/* Text layer ko khaali chhoda hai kyunki text already image ke andar designed hai */}
        </div>
      </div>
    </div>
  );
}