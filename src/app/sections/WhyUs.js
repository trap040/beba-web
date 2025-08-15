'use client'

import React, { useState, useRef, useEffect } from 'react'; 
import { MapPin, Clock, Shield, ArrowRight, CheckCircle } from 'lucide-react'; 

export default function WhyUs() {
  const [activeFeature, setActiveFeature] = useState(0); 
  const scrollContainerRef = useRef(null);
  const [isUserScrolling, setIsUserScrolling] = useState(false);

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Instant Booking",
      description: "Get a ride in seconds with our smart matching algorithm that connects you to the nearest available driver",
      highlight: "Average wait time: 2 minutes",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe & Secure",
      description: "Verified drivers and real-time tracking for your peace of mind with 24/7 customer support",
      highlight: "99.9% safety rating",
      color: "from-emerald-500 to-green-600"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Smart Routes",
      description: "AI-powered routing to get you there faster and cheaper, avoiding traffic and finding optimal paths",
      highlight: "Save up to 30% on travel time",
      color: "from-purple-500 to-violet-600"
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

      const nextIndex = (activeFeature + 1) % features.length;
      const cardWidth = 316; // 300px width + 16px gap

      container.scrollTo({
        left: nextIndex * cardWidth,
        behavior: 'smooth'
      });

      setActiveFeature(nextIndex);
    };

    // Start auto-scroll interval
    autoScrollInterval = setInterval(autoScroll, 3000);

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
        autoScrollInterval = setInterval(autoScroll, 3000);
      }, 2000);
    };

    // Handle scroll end to update current index
    const handleScrollEnd = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = 316;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveFeature(newIndex);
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
  }, [activeFeature, isUserScrolling, features.length]);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#206606] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose <span className="bg-[#206606] bg-clip-text text-transparent"> BebaFleet </span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of transportation with cutting-edge technology, 
            unmatched reliability, and premium service that puts you first.
          </p>
        </div>

        {/* Mobile: Horizontal scroll with auto-scroll */}
        <div className="md:hidden">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide px-4"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-6 rounded-3xl border transition-all duration-500 min-w-[300px] max-w-[300px] flex-shrink-0 snap-center overflow-hidden ${
                  activeFeature === index
                    ? 'border-[#206606]/30 bg-white shadow-2xl'
                    : 'border-gray-200/60 bg-white/80 backdrop-blur-sm'
                }`}
              >
                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Floating icon background */}
                <div className="absolute top-4 right-4 opacity-10">
                  <div className="w-20 h-20 text-gray-400">
                    {React.cloneElement(feature.icon, { className: "w-full h-full" })}
                  </div>
                </div>

                <div className="relative space-y-4">
                  {/* Icon with animated background */}
                  <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    activeFeature === index 
                      ? `bg-gradient-to-br ${feature.color} text-white shadow-lg` 
                      : 'bg-gray-50 text-[#206606]'
                  }`}>
                    {React.cloneElement(feature.icon, { className: "w-7 h-7" })}
                    {activeFeature === index && (
                      <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse"></div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>

                  {/* Highlight badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold transition-all duration-500 ${
                    activeFeature === index
                      ? 'bg-[#206606]/10 text-[#206606]'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      activeFeature === index ? 'bg-[#206606]' : 'bg-gray-400'
                    } transition-colors duration-500`}></div>
                    {feature.highlight}
                  </div>

                  {/* Animated arrow */}
                  <div className="flex items-center gap-2 text-[#206606] opacity-60 transition-all duration-300">
                    <span className="text-sm font-semibold">Learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} transform ${
                  activeFeature === index ? 'scale-x-100' : 'scale-x-0'
                } transition-transform duration-500 origin-left`}></div>
              </div>
            ))}
          </div>

          {/* Dots indicator for mobile */}
          <div className="flex justify-center mt-6 gap-2">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const cardWidth = 316;
                  scrollContainerRef.current?.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                  });
                  setActiveFeature(index);
                }}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === activeFeature ? 'bg-[#206606]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-8 lg:p-10 rounded-3xl border transition-all duration-500 cursor-pointer overflow-hidden ${
                activeFeature === index
                  ? 'border-[#206606]/30 bg-white shadow-2xl transform scale-105'
                  : 'border-gray-200/60 bg-white/80 backdrop-blur-sm hover:border-[#206606]/20 hover:shadow-xl hover:transform hover:scale-102'
              }`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Floating icon background */}
              <div className="absolute top-4 right-4 opacity-10">
                <div className="w-24 h-24 text-gray-400">
                  {React.cloneElement(feature.icon, { className: "w-full h-full" })}
                </div>
              </div>

              <div className="relative space-y-6">
                {/* Icon with animated background */}
                <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  activeFeature === index 
                    ? `bg-gradient-to-br ${feature.color} text-white shadow-lg` 
                    : 'bg-gray-50 text-[#206606] group-hover:bg-gray-100'
                }`}>
                  {feature.icon}
                  {activeFeature === index && (
                    <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse"></div>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#206606] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {feature.description}
                  </p>
                </div>

                {/* Highlight badge */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-500 ${
                  activeFeature === index
                    ? 'bg-[#206606]/10 text-[#206606]'
                    : 'bg-gray-100 text-gray-600 group-hover:bg-[#206606]/5 group-hover:text-[#206606]'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    activeFeature === index ? 'bg-[#206606]' : 'bg-gray-400'
                  } transition-colors duration-500`}></div>
                  {feature.highlight}
                </div>

                {/* Animated arrow */}
                <div className="flex items-center gap-2 text-[#206606] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                  <span className="text-sm font-semibold">Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center gap-4 bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#206606] to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                4.9
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center text-white">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900">Ready to experience the difference?</p>
              <p className="text-sm text-gray-600">Join thousands of satisfied customers today</p>
            </div>
            <ArrowRight className="w-6 h-6 text-[#206606]" />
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