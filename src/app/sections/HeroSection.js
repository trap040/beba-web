// app/sections/HeroSection.jsx
'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

export default function HeroSection({ products, activeProductId, onSelectProduct }) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const activeProduct = products.find(p => p.id === activeProductId);

  if (!activeProduct) {
    return null;
  }

  // Split the title and prepare for dynamic rendering
  const titleParts = activeProduct.title.split(new RegExp(`(${activeProduct.highlight?.word})`, 'i'));

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background Image Container */}
      <AnimatePresence mode="wait">
        {isHydrated && (
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0"
          >
            <Image
              src={activeProduct.mobileImage || activeProduct.image}
              alt={activeProduct.title}
              key={activeProduct.image}
              fill
              className="object-cover object-center md:hidden"
              priority
            />

            <Image
            src={activeProduct.image}
            alt={activeProduct.title}
            fill
            className="object-cover object-center hidden md:block" // `hidden md:block` hides it on small screens and shows it on medium and larger
            priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end">
        
        {/* Container for all hero content */}
        <div className="max-w-2xl text-white mb-24">
          <AnimatePresence mode="wait">
            {isHydrated && (
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <h1 className="text-5xl font-bold mb-4">
                  {titleParts.map((part, index) =>
                    part === activeProduct.highlight?.word ? (
                      <span key={index} style={{ color: activeProduct.highlight.color }}>
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </h1>
                <p className="mb-6 text-lg text-gray-200">{activeProduct.description}</p>
                {activeProduct.cta && (
                  <a href={activeProduct.cta.link} className="inline-block bg-white text-black px-5 py-3 rounded-md font-medium hover:bg-gray-200 transition">
                    {activeProduct.cta.text}
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Selector Tabs */}
          <nav className="flex gap-8 bg-white p-2 rounded-t-lg">
            {products.map((p) => {
              const IconComponent = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className={`flex flex-col items-center gap-2 py-4 px-4 transition-all duration-200 
                    ${p.id === activeProductId 
                      ? "border-b-2 border-[#206606] text-[#206606] font-bold" 
                      : "border-b-2 border-transparent text-gray-950 hover:text-[#206606]"}`}
                >
                  {IconComponent && <IconComponent className="text-2xl" />}
                  <span className="capitalize">{p.id}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}