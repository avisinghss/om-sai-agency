import React from 'react';

export default function Banner() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-4 pt-6">
      <div className="bg-gradient-to-r from-blue-800 to-blue-950 text-white rounded-2xl p-8 text-center relative overflow-hidden shadow-md">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-tight">Retail Deals - Shop Now!</h1>
        <p className="text-blue-200 text-sm md:text-base max-w-md mx-auto">
          Get verified distributions directly to your business outlet effortlessly.
        </p>
      </div>
    </section>
  );
}