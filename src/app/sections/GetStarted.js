'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Smartphone, MapPin, CheckCircle, ArrowRight } from 'lucide-react';

export default function GetStarted() {
  const [activeStep, setActiveStep] = useState(0);
  const scrollContainerRef = useRef(null);
  const [isUserScrolling, setIsUserScrolling] = useState(false);

  const steps = [
    { 
      step: "01", 
      title: "Book Your Ride", 
      desc: "Simply enter your destination and we'll instantly connect you with the perfect driver for your journey",
      icon: <Smartphone className="w-8 h-8" />,
      detail: "Smart matching algorithm finds the nearest driver"
    },
    { 
      step: "02", 
      title: "Meet Your Driver", 
      desc: "Track your driver in real-time as they arrive at your exact location within minutes of booking",
      icon: <MapPin className="w-8 h-8" />,
      detail: "Real-time GPS tracking and driver details"
    },
    { 
      step: "03", 
      title: "Enjoy the Ride", 
      desc: "Sit back and relax in comfort as we take you safely to your destination via the optimal route",
      icon: <CheckCircle className="w-8 h-8" />,
      detail: "Cashless payment and trip summary included"
    }
  ];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollTimeout;
    let autoScrollInterval;

    // Function to handle auto-scroll
    const autoScroll = () => {
      if (isUserScrolling) return;

      const nextIndex = (activeStep + 1) % steps.length;
      const cardWidth = 296; // 280px width + 16px gap

      container.scrollTo({
        left: nextIndex * cardWidth,
        behavior: 'smooth'
      });

      setActiveStep(nextIndex);
    };

    // Start auto-scroll interval
    autoScrollInterval = setInterval(autoScroll, 4000);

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
        autoScrollInterval = setInterval(autoScroll, 4000);
      }, 2000);
    };

    // Handle scroll end to update current index
    const handleScrollEnd = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = 296;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveStep(newIndex);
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
  }, [activeStep, isUserScrolling, steps.length]);

  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-[#206606] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-flex items-center gap-2 bg-[#206606]/10 text-[#206606] px-4 py-2 rounded-full text-sm font-semibold">
            <div className="w-2 h-2 bg-[#206606] rounded-full animate-pulse"></div>
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Getting Started is <span className="text-[#206606] relative">
              Simple
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#206606]/20 rounded-full"></div>
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Three seamless steps to reach your destination with comfort and confidence
          </p>
        </div>

        {/* Mobile: Horizontal scroll with auto-scroll */}
        <div className="md:hidden">
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-6"
          >
            {steps.map((item, index) => (
              <div
                key={index}
                className="relative min-w-[280px] max-w-[280px] flex-shrink-0 snap-center"
              >
                <div className={`bg-white rounded-2xl p-6 shadow-lg border transition-all duration-500 ${
                  activeStep === index 
                    ? 'border-[#206606] shadow-xl transform scale-[1.02]' 
                    : 'border-gray-200'
                }`}>
                  {/* Step number in corner */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`text-3xl font-bold transition-colors duration-300 ${
                      activeStep === index ? 'text-[#206606]' : 'text-gray-300'
                    }`}>
                      {item.step}
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      activeStep === index 
                        ? 'bg-[#206606] text-white' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className={`text-lg font-bold transition-colors duration-300 ${
                      activeStep === index ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                    
                    {/* Detail text */}
                    <div className={`text-xs font-medium pt-2 transition-colors duration-300 ${
                      activeStep === index ? 'text-[#206606]' : 'text-gray-400'
                    }`}>
                      {item.detail}
                    </div>
                  </div>

                  {/* Active indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-[#206606] rounded-b-2xl transform transition-all duration-500 ${
                    activeStep === index ? 'scale-x-100' : 'scale-x-0'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile dots indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const cardWidth = 296; // 280px + 16px gap
                  scrollContainerRef.current?.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                  });
                  setActiveStep(index);
                }}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === activeStep ? 'bg-[#206606]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Enhanced grid layout */}
        <div className="hidden md:block">
          {/* Progress line */}
          <div className="relative mb-16">
            <div className="absolute top-10 left-0 right-0 h-1 bg-gray-200 rounded-full"></div>
            <div className="absolute top-10 left-0 h-1 bg-gradient-to-r from-[#206606] to-blue-500 rounded-full transition-all duration-1000 ease-out"
                 style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((item, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer transition-all duration-500 ${
                  activeStep === index ? 'transform scale-105' : 'hover:transform hover:scale-102'
                }`}
                onMouseEnter={() => setActiveStep(index)}
              >
                <div className={`bg-white border-2 rounded-3xl p-8 lg:p-10 shadow-lg transition-all duration-500 h-full ${
                  activeStep === index 
                    ? 'border-[#206606]/30 shadow-xl' 
                    : 'border-gray-100 group-hover:border-[#206606]/20 group-hover:shadow-xl'
                }`}>
                  {/* Step number badge */}
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                    {item.step}
                  </div>

                  {/* Icon circle */}
                  <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center font-bold text-xl mb-8 shadow-lg transition-all duration-500 ${
                    activeStep === index 
                      ? 'bg-gradient-to-br from-[#206606] to-green-600 text-white scale-110' 
                      : 'bg-[#206606] text-white group-hover:scale-105'
                  }`}>
                    {item.icon}
                    {activeStep === index && (
                      <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#206606] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    
                    {/* Detail badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeStep === index 
                        ? 'bg-[#206606]/10 text-[#206606]' 
                        : 'bg-gray-50 text-gray-700 group-hover:bg-[#206606]/5 group-hover:text-[#206606]'
                    }`}>
                      <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        activeStep === index ? 'bg-[#206606]' : 'bg-gray-400'
                      }`}></div>
                      {item.detail}
                    </div>

                    {/* Learn more link */}
                    <div className="flex items-center justify-center gap-2 text-[#206606] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="text-sm font-semibold">Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Active indicator line */}
                  <div className={`absolute bottom-0 left-4 right-4 h-1 bg-gradient-to-r from-[#206606] to-blue-500 rounded-full transform transition-all duration-500 ${
                    activeStep === index ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50 group-hover:opacity-50'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-20">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-white border border-gray-200 rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#206606] to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 text-lg">Ready to get started?</p>
                <p className="text-gray-600">Download the app and book your first ride today</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="bg-[#206606] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1a5505] transition-colors duration-300 shadow-md">
                Download App
              </button>
              <button className="border border-[#206606] text-[#206606] px-6 py-3 rounded-xl font-semibold hover:bg-[#206606]/5 transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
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