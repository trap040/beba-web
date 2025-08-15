// sections/RideSection.jsx
'use client'

import React from 'react';
import Image from 'next/image';
import { CheckCircle, Shield, Users, Bell } from 'lucide-react';

export default function RideSection() {
  const howItWorksSteps = [
    {
      number: 1,
      title: "Request a Trip",
      description: "Choose your starting destination and where you want to go for your trip"
    },
    {
      number: 2,
      title: "Choose a Driver",
      description: "Browse and select from available drivers in your area"
    },
    {
      number: 3,
      title: "Enjoy the Ride",
      description: "Track your driver's location and enjoy a comfortable ride"
    },
    {
      number: 4,
      title: "Rate and Pay",
      description: "Rate your experience and make secure payment through the app"
    }
  ];

  const appFeatures = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Easy Booking",
      description: "Book your ride in just a few taps with our intuitive interface"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Rides",
      description: "All drivers are verified and background checked for your safety"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Reliable",
      description: "Count on us for punctual and dependable transportation services"
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Real-time",
      description: "Get live updates on your driver's location and estimated arrival time"
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* How Beba Works Section */}
      <section className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How Beba Ride Works
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Download Beba app now and request a ride in seconds and get you to
            your destination quickly and safely
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          {/* Phone Mockup */}
          <div className="relative w-full lg:w-auto flex justify-center lg:justify-start">
            <div className="relative w-48 h-72 sm:w-56 sm:h-84 lg:w-64 lg:h-96">
              <div className="absolute inset-0 bg-[#206606] rounded-full transform scale-110 sm:scale-125 lg:scale-150 opacity-20"></div>
              <div className="relative z-10 flex justify-center items-center h-full">
                <Image
                  src="/phon1.png"
                  alt="Beba App Interface"
                  width={192}
                  height={288}
                  className="w-full h-auto max-w-[192px] sm:max-w-[224px] lg:max-w-[256px]"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="w-full lg:max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {howItWorksSteps.map((step) => (
                <div key={step.number} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-[#206606] text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How Does This App Work Section */}
      <section className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How does this app work
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Whether you're heading to the airport, exploring the city, or need a quick 
            ride across town, Beba connects you with reliable drivers
          </p>
          <button className="mt-6 bg-[#206606] text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
            Download
          </button>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          {/* Phone Mockups */}
          <div className="relative w-full lg:w-auto flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-[#206606] rounded-full w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 transform -translate-x-4 sm:-translate-x-8 translate-y-4 sm:translate-y-8 opacity-20"></div>
              <div className="relative z-10 flex items-center justify-center">
                <div className="relative">
                  <Image
                    src="/phon1.png"
                    alt="Beba App Booking"
                    width={140}
                    height={210}
                    className="transform -rotate-12 w-auto h-auto max-w-[140px] sm:max-w-[160px] lg:max-w-[200px]"
                  />
                </div>
                <div className="relative ml-2 sm:ml-4 mt-4 sm:mt-8">
                  <Image
                    src="/phon1.png"
                    alt="Beba App Map"
                    width={140}
                    height={210}
                    className="transform rotate-12 w-auto h-auto max-w-[140px] sm:max-w-[160px] lg:max-w-[200px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="w-full lg:max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {appFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#206606] text-white rounded-lg flex items-center justify-center">
                      {feature.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Download App CTA Section */}
      <section className="mx-4 sm:mx-6 lg:mx-8 max-w-7xl lg:mx-auto mb-8 sm:mb-16">
        <div className="bg-[#206606] rounded-2xl px-6 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-16 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Download Beba App
              </h2>
              <p className="text-green-100 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                Download the Beba app today and start enjoying convenient, reliable, 
                and affordable rides at your fingertips. Whether you need a quick trip 
                across town or a ride to the airport, Beba connects you with verified 
                drivers in your area. Experience seamless booking, real-time tracking, 
                and secure payments all in one easy-to-use app.
              </p>
              <button className="bg-white text-[#206606] px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Started
              </button>
            </div>
            
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                <Image
                  src="/phon1.png"
                  alt="Download Beba App"
                  width={200}
                  height={300}
                  className="w-auto h-auto max-w-[200px] sm:max-w-[220px] lg:max-w-[250px] lg:translate-x-8"
                />
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-[#206606] rounded-full transform translate-x-16 sm:translate-x-24 lg:translate-x-32 -translate-y-16 sm:-translate-y-24 lg:-translate-y-32 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-36 sm:h-36 lg:w-48 lg:h-48 bg-[#206606] rounded-full transform -translate-x-12 sm:-translate-x-18 lg:-translate-x-24 translate-y-12 sm:translate-y-18 lg:translate-y-24 opacity-20"></div>
        </div>
      </section>
    </div>
  );
}