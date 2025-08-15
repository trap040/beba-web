// BebaFleetLanding.jsx
'use client'

import React, { useState } from 'react';
import HeroSection from '../sections/HeroSection';
import EarnSection from '../sections/EarnSection'; // Assuming you have this component
import ServicesSection from '../sections/Services'; // Assuming you have this component
import GetStarted from '../sections/GetStarted'; // Assuming you have this component
import WhyUs from '../sections/WhyUs'; // Assuming you have this component
import RideSection from '../sections/RideSection';
import EatsSection from '../sections/EatsSection';
import GasSection from '../sections/GasSection';
import { heroProducts } from '../data/Products';



const benefitSections = [
  {
    title: "Swift & Seamless Rides, Anytime",
    description: "Experience unparalleled convenience with BebaFleet. Whether it's an urgent meeting or a late-night outing, our smart matching algorithm connects you with a ride in mere seconds. No more waiting, just go!",
    image: "/street.png",
    imageAlt: "Car driving through Nairobi",
    reverse: false,
  },
  {
    title: "Your Safety, Our Priority",
    description: "Travel with absolute peace of mind. BebaFleet prides itself on a rigorous driver verification process and real-time tracking for every journey. Our dedicated support team is available 24/7 to ensure your safe and comfortable ride.",
    image: "/safe-driver.png",
    imageAlt: "Driver showing thumbs up",
    reverse: true,
  },
  {
    title: "Smart Routes, Smarter Savings",
    description: "Navigate Nairobi's bustling streets with our advanced AI-powered routing. BebaFleet optimizes your journey for speed and cost-efficiency, ensuring you reach your destination faster and for less, every single time.",
    image: "/map.png",
    imageAlt: "Navigation on a phone screen",
    reverse: false,
  }
];

export default function BebaFleetLanding() {
  const [activeProductId, setActiveProductId] = useState(heroProducts[0].id);
  const benefitSectionsComponent = (
    <>
      {benefitSections.map((section, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${section.reverse ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={`${section.reverse ? 'lg:order-2' : 'lg:order-1'} flex justify-center`}>
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  className="rounded-3xl shadow-xl w-full max-w-lg h-auto object-cover"
                />
              </div>
              <div className={`${section.reverse ? 'lg:order-1' : 'lg:order-2'} space-y-6 text-center lg:text-left`}>
                <h2 className="text-4xl font-bold text-gray-900">
                  {section.title.split(' ')[0]} <span className="text-[#206606]">{section.title.split(' ')[1]}</span> {section.title.split(' ').slice(2).join(' ')}
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section receives the state and setter */}
      <HeroSection 
        products={heroProducts} 
        activeProductId={activeProductId} 
        onSelectProduct={setActiveProductId} 
      />

      {/* Conditionally render sections based on the active product */}
      {activeProductId === 'ride' && (
        <>
          <RideSection/>
          {/*benefitSectionsComponent*/}
          <WhyUs/>
        </>
      )}

      {activeProductId === 'eats' && (
        <>
          <EatsSection/>
        </>
      )}

      {activeProductId === 'gas' && (
        <>
        <GasSection/>
        </>
      )}
    
      {/*<GetStarted />*/}
    </main>
  );
}