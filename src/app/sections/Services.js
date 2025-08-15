'use client'

import React, { useEffect, useRef, useState } from 'react';
import { CarFront, Utensils, CookingPot, Briefcase, ArrowRight } from 'lucide-react';

export default function OurServicesSection() {
  // Data for each service, including an icon component
  const services = [
    {
      id: 'rides',
      name: 'Beba Rides',
      icon: CarFront,
      description: 'Quick, safe, and reliable rides for every journey. Tap to get picked up by top-rated drivers.',
      buttonText: 'Find a Ride',
      buttonLink: '#',
    },
    {
      id: 'eats',
      name: 'Beba Eats',
      icon: Utensils,
      description: 'Craving convenience? Get your favorite meals delivered fast from local restaurants to your door.',
      buttonText: 'Order Food',
      buttonLink: '#',
    },
    {
      id: 'gas',
      name: 'Beba Gas',
      icon: CookingPot,
      description: 'Order gas securely, delivered right to your location. Fast and reliable refuels for your personal or business vehicles.',
      buttonText: 'Order Gas',
      buttonLink: '#',
    },
    /*{
      id: 'business',
      name: 'BebaFleet Business',
      icon: Briefcase,
      description: 'Streamline corporate travel and logistics. Efficient solutions for businesses of all sizes.',
      buttonText: 'For Business',
      buttonLink: '#',
    },*/
  ];

  const scrollContainerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isUserScrolling, setIsUserScrolling] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollTimeout;
    let autoScrollInterval;

    // Function to handle auto-scroll
    const autoScroll = () => {
      if (isUserScrolling) return;

      const nextIndex = (currentIndex + 1) % services.length;
      const cardWidth = 316; // 300px width + 16px gap

      container.scrollTo({
        left: nextIndex * cardWidth,
        behavior: 'smooth'
      });

      setCurrentIndex(nextIndex);
    };

    // Start auto-scroll interval
    autoScrollInterval = setInterval(autoScroll, 1500);

    // Handle user scroll detection
    const handleScroll = () => {
      setIsUserScrolling(true);
      clearInterval(autoScrollInterval);

      // Clear existing timeout
      clearTimeout(scrollTimeout);

      // Resume auto-scroll after user stops scrolling
      scrollTimeout = setTimeout(() => {
        setIsUserScrolling(false);
        // Restart auto-scroll interval
        autoScrollInterval = setInterval(autoScroll, 1500);
      }, 2000);
    };

    // Handle scroll end to update current index
    const handleScrollEnd = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = 316;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    container.addEventListener('scrollend', handleScrollEnd);

    // Cleanup
    return () => {
      clearInterval(autoScrollInterval);
      clearTimeout(scrollTimeout);
      if (container) {
        container.removeEventListener('scroll', handleScroll);
        container.removeEventListener('scrollend', handleScrollEnd);
      }
    };
  }, [currentIndex, isUserScrolling, services.length]);

  return (
    <section className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Logo Arrangements Section */}
        <div className="mb-12 py-8 rounded-lg">
          {/* Mobile Layout - Stacked */}
          <div className="md:hidden flex flex-col items-center space-y-6">
            {/* Section 1: Trusted by text and avatars */}
            <div className="flex flex-col items-center text-center">
              <div className="flex -space-x-2 mb-3">
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait1.jpg" alt="Avatar 1"/>
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait2.jpg" alt="Avatar 2"/>
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait3.jpg" alt="Avatar 3"/>
              </div>
              <p className="text-gray-700 font-semibold text-base">
                Trusted by <span className="font-bold">100k+</span> people
              </p>
              <p className="text-gray-700 font-semibold text-base">
                across <span className="font-bold"></span> Kenya
              </p>
            </div>

            {/* Section 2: Company Logos */}
            <div className="flex items-center justify-center gap-8">
              <img src="/eats.png" alt="eats logo" className="h-7 opacity-75 hover:opacity-100 transition-opacity" />
              <img src="/gas.png" alt="gas logo" className="h-7 opacity-75 hover:opacity-100 transition-opacity" />
              <img src="/water.png" alt="water logo" className="h-12 opacity-75 hover:opacity-100 transition-opacity" />
            </div>

            {/* Section 3: NTSA Logo and text */}
            <div className="flex flex-col items-center text-center">
              <img src="/ntsa.svg" alt="NTSA" className="h-10 opacity-90 mb-2" />
              <p className="text-gray-700 font-semibold text-base">NTSA Approved</p>
            </div>
          </div>

          {/* Desktop Layout - Current horizontal layout */}
          <div className="hidden md:flex md:flex-col lg:flex-row items-center justify-between">
            {/* Section 1: Trusted by text and avatars */}
            <div className="flex items-center gap-4 mb-6 lg:mb-0">
              <div className="flex -space-x-2">
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait1.jpg" alt="Avatar 1"/>
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait2.jpg" alt="Avatar 2"/>
                <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="/potrait3.jpg" alt="Avatar 3"/>
              </div>
              <p className="text-gray-700 font-semibold text-lg">Trusted by <span className="font-bold">100k+</span> people across <span className="font-bold"></span> Kenya</p>
            </div>

            {/* Section 2: Company Logos */}
            <div className="flex items-center flex-wrap justify-center gap-x-10 gap-y-6 md:gap-x-16 mb-6 lg:mb-0">
              <img src="/eats.png" alt="eats logo" className="h-8 md:h-10 opacity-75 hover:opacity-100 transition-opacity" />
              <img src="/gas.png" alt="gas logo" className="h-9 md:h-11 opacity-75 hover:opacity-100 transition-opacity" />
              <img src="/water.png" alt="water logo" className="h-8 md:h-10 opacity-75 hover:opacity-100 transition-opacity" />
            </div>

            {/* Section 3: NTSA Logo and text */}
            <div className="flex items-center gap-3">
              <img src="/ntsa.svg" alt="NTSA" className="h-10 opacity-90" />
              <p className="text-gray-700 font-semibold text-lg max-w-[120px]">NTSA Approved</p>
            </div>
          </div>
        </div>

        {/* Existing "Other available services" content - now below logos */}
        <div className="text-center border-t pt-12 mb-12">
          <p className="text-lg font-bold text-gray-700 max-w-2xl mx-auto">
            Explore our comprehensive range of services.
          </p>
        </div>

        {/* Mobile: Horizontal scroll with auto-scroll, Desktop: Grid */}
        <div className="md:hidden">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide px-4"
          >
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-gray-50 border border-gray-100 rounded-xl p-6 text-center flex flex-col items-center justify-between min-w-[300px] max-w-[300px] flex-shrink-0 snap-center transition-all duration-300 ease-in-out transform hover:shadow-lg hover:scale-[1.02]"
              >
                {/* Icon */}
                <div className="mb-4">
                  <service.icon className="w-12 h-12 text-[#206606]" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>

                {/* Description */}
                <p className="text-gray-700 mb-4 text-sm flex-grow">{service.description}</p>

                {/* Button */}
                <a
                  href={service.buttonLink}
                  className="inline-flex items-center justify-center gap-2 bg-[#206606] text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-[#1a5505] transition-colors duration-300 shadow-md transform hover:-translate-y-0.5"
                >
                  {service.buttonText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>

          {/* Dots indicator for mobile */}
          <div className="flex justify-center mt-4 gap-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const cardWidth = 316;
                  scrollContainerRef.current?.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                  });
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-[#206606]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gray-50 border border-gray-100 rounded-xl p-8 text-center flex flex-col items-center justify-between h-full transition-all duration-300 ease-in-out transform hover:shadow-lg hover:scale-[1.02]"
            >
              {/* Icon */}
              <div className="mb-6">
                <service.icon className="w-16 h-16 text-[#206606]" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>

              {/* Description */}
              <p className="text-gray-700 mb-6 flex-grow">{service.description}</p>

              {/* Button */}
              <a
                href={service.buttonLink}
                className="inline-flex items-center justify-center gap-2 bg-[#206606] text-white px-6 py-3 rounded-full font-semibold text-base hover:bg-[#1a5505] transition-colors duration-300 shadow-md transform hover:-translate-y-0.5"
              >
                {service.buttonText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}