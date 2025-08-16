// sections/GasSection.jsx
'use client'

import React from 'react';
import { Smartphone, Truck, Users, Leaf, Home, Flame } from 'lucide-react';

export default function GasSection() {
  const cylinderOptions = [
    {
      size: "3KG",
      price: "1,200",
      type: "Compact",
      features: [
        { text: "Portable & easy to handle" },
        { text: "Perfect for single households" },
        { text: "Ideal for camping or small kitchens" }
      ],
      icon: <Home className="w-8 h-8 text-white" />
    },
    {
      size: "6KG",
      price: "2,100",
      type: "Standard",
      features: [
        { text: "Most popular choice for families" },
        { text: "Balanced between size and capacity" },
        { text: "Great value for everyday cooking" }
      ],
      popular: true,
      icon: <Users className="w-8 h-8 text-white" />
    },
    {
      size: "9KG",
      price: "3,000",
      type: "Family",
      features: [
        { text: "Long-lasting for larger families" },
        { text: "Fewer refills, more convenience" },
        { text: "Cost-effective for heavy use" }
      ],
      icon: <Home className="w-8 h-8 text-white" />
    },
    {
      size: "13KG",
      price: "4,200",
      type: "Commercial",
      features: [
        { text: "Designed for high-demand kitchens" },
        { text: "Maximum capacity for business use" },
        { text: "Secure and durable design" }
      ],
      icon: <Flame className="w-8 h-8 text-white" />
    }
  ];

  return (
    <div className="bg-green-100 text-gray-900 font-sans">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24 bg-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
              Cooking Gas on Demand, <br className="hidden sm:inline" />Delivered to Your Door
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Skip the queue and the hassle. Our service provides quick, safe, and professional gas cylinder delivery right when you need it.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto mt-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg transform transition-transform hover:scale-105">
              <Smartphone className="w-10 h-10 text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold text-lg">Smart Ordering</h3>
              <p className="text-sm text-gray-500 mt-1">Order in seconds via our app.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg transform transition-transform hover:scale-105">
              <Truck className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-bold text-lg">Fast Delivery</h3>
              <p className="text-sm text-gray-500 mt-1">Delivery in under 2 hours.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg transform transition-transform hover:scale-105">
              <Users className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-bold text-lg">Expert Installation</h3>
              <p className="text-sm text-gray-500 mt-1">Trained technicians ensure safety.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg transform transition-transform hover:scale-105">
              <Leaf className="w-10 h-10 text-red-500 mx-auto mb-3" />
              <h3 className="font-bold text-lg">Certified Safety</h3>
              <p className="text-sm text-gray-500 mt-1">Rigorous safety checks on all cylinders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Cylinders */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Choose Your Cylinder</h2>
            <p className="text-lg text-gray-600">We offer a range of sizes to suit every need.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cylinderOptions.map((cylinder, index) => (
              <div key={index} className={`relative p-8 rounded-3xl text-center shadow-lg transition-all duration-300 hover:shadow-2xl ${cylinder.popular ? 'bg-gradient-to-br from-green-100 to-green-200' : 'bg-gray-100'}`}>
                {cylinder.popular && (
                  <span className="absolute top-0 right-0 -mt-3 -mr-3 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md transform rotate-6">
                    Most Popular
                  </span>
                )}
                
                <div className={`p-4 rounded-full inline-block mb-4 ${cylinder.popular ? 'bg-green-500' : 'bg-gray-800'}`}>
                  {cylinder.icon}
                </div>

                <h3 className="text-3xl font-extrabold text-gray-900 mb-2">{cylinder.size}</h3>
                <p className="text-xl font-semibold text-gray-600 mb-4">KES {cylinder.price}</p>
                
                <ul className="text-left space-y-2 mb-6">
                  {cylinder.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <svg className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order - Simplified & Visual */}
      <section className="py-20 bg-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get Gas in 3 Easy Steps</h2>
            <p className="text-lg text-gray-600">From a few taps on your phone to a full cylinder at home.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-80 bg-gray-200 rounded-3xl shadow-xl flex items-center justify-center mb-6 border-4 border-gray-300">
                <span className="text-gray-400 text-sm">[Screenshot: App Download]</span>
              </div>
              <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold -mt-10 mb-4 z-10">1</div>
              <h3 className="text-xl font-semibold mb-2">Download Our App</h3>
              <p className="text-gray-600">Get the app on Google Play or the App Store to start your order.</p>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-80 bg-gray-200 rounded-3xl shadow-xl flex items-center justify-center mb-6 border-4 border-gray-300">
                <span className="text-gray-400 text-sm">[Screenshot: Place an Order]</span>
              </div>
              <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold -mt-10 mb-4 z-10">2</div>
              <h3 className="text-xl font-semibold mb-2">Select & Order</h3>
              <p className="text-gray-600">Choose your cylinder size and delivery time with just a few taps.</p>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-80 bg-gray-200 rounded-3xl shadow-xl flex items-center justify-center mb-6 border-4 border-gray-300">
                <span className="text-gray-400 text-sm">[Screenshot: Delivery Tracking]</span>
              </div>
              <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold -mt-10 mb-4 z-10">3</div>
              <h3 className="text-xl font-semibold mb-2">Receive & Install</h3>
              <p className="text-gray-600">Our team delivers and safely installs your new cylinder for you.</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}