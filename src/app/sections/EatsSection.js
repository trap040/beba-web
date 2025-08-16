// sections/EatsSection.jsx
'use client'

import React from 'react';
import Image from 'next/image';
import { Clock, Shield, Truck, Star, MapPin, Smartphone, ChefHat, ShoppingBag } from 'lucide-react';

export default function EatsSection() {
  const topRestaurants = [
    // Corrected the logo path to match the user's file name "kfc.png".
    // Please ensure all other logo files exist with the specified names in your /public directory.
    { id: 1, name: "KFC", rating: 4.8, logo: "/kfc.png" },
    { id: 2, name: "Burger King", rating: 4.7, logo: "/king.png" },
    { id: 3, name: "Jajemelo", rating: 4.9, logo: "/jajemelo-logo.png" },
    { id: 4, name: "Big Square", rating: 4.6, logo: "/big.png" },
    { id: 5, name: "Papa Jones", rating: 4.8, logo: "/john.png" },
    { id: 6, name: "Big Knife", rating: 4.7, logo: "/knife.png" },
    { id: 7, name: "Pizza Hut", rating: 4.9, logo: "/hut.png" },
    { id: 8, name: "Creamy Inn", rating: 4.5, logo: "/creamy-inn-logo.png" }
  ];

  const deliveryFeatures = [
    {
      icon: <Clock className="w-8 h-8 text-white" />,
      title: "Fast Delivery",
      description: "Get your food delivered hot and fresh in under 30 minutes"
    },
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: "Safe Payment",
      description: "Secure payment methods with multiple options for your convenience"
    },
    {
      icon: <Truck className="w-8 h-8 text-white" />,
      title: "Real-time Tracking",
      description: "Track your order from restaurant to your doorstep in real-time"
    }
  ];

  const counties = [
    "Kakamega", "Mombasa", "Nairobi", "Nakuru", "Kisumu", "Eldoret",
  ];

  const partnerships = [
    {
      icon: <Truck className="w-12 h-12 text-white" />,
      title: "Become a Rider",
      description: "Join our delivery team and earn money with flexible working hours",
      buttonText: "Join Now",
      buttonColor: "bg-white text-green-600 hover:bg-gray-100"
    },
    {
      icon: <ChefHat className="w-12 h-12 text-white" />,
      title: "Become a Partner",
      description: "Partner with us to reach more customers and grow your restaurant business",
      buttonText: "Partner Now",
      buttonColor: "bg-white text-green-600 hover:bg-gray-100"
    },
    {
      icon: <ShoppingBag className="w-12 h-12 text-white" />,
      title: "Careers",
      description: "Join our team and help us revolutionize food delivery across the region",
      buttonText: "Apply Now",
      buttonColor: "bg-white text-green-600 hover:bg-gray-100"
    }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-200 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Fresh Food</span> Delivered to You
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Order from your favorite local restaurants and get it delivered fast and fresh, right to your doorstep.
          </p>
          <div className="flex justify-center gap-6 text-gray-200">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-green-500" />
              <span className="font-medium">Top-Rated Restaurants</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-green-500" />
              <span className="font-medium">30 Min Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-green-600" />
              <span className="font-medium">Safe & Secure</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Restaurants */}
      <section className="relative py-20 bg-white">
        {/* Background decorative image with opacity */}
        <div className="absolute inset-0 z-0 opacity-10">
          <Image
            src="/eatsBG.svg" // You'll need to place your pattern image here
            alt="Decorative Pattern"
            layout="fill"
            objectFit="cover"
            quality={100}
            className="w-full h-full"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Top Restaurants in Your Area</h2>
            <p className="text-lg text-gray-600">Discover delicious food from our top-rated partners.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {topRestaurants.map((restaurant, index) => (
              <div key={index} className="text-center flex flex-col items-center">
                {/* The parent container now handles the rounded shape and shadow */}
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg transform transition-transform hover:scale-105">
                  {/* Check for a logo and render the Image component with fixed width and height */}
                  {restaurant.logo ? (
                    <Image
                      src={restaurant.logo}
                      alt={restaurant.name}
                      width={128} // Explicitly set width
                      height={128} // Explicitly set height
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    // Fallback logic for when there's no logo
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <span className="text-3xl font-extrabold text-gray-600">{restaurant.name.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-gray-900">{restaurant.name}</h3>
                  <div className="flex items-center justify-center text-sm text-gray-500 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span>{restaurant.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order - Simplified Steps */}
      <section className="py-20 bg-black">
        <div className="max-w-5xl  mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-200 mb-4">How to Get Started</h2>
            <p className="text-lg text-gray-200">Ordering is just a few taps away.</p>
          </div>
          <div className="space-y-12">
            <div className="flex flex-col sm:flex-row items-center gap-8 lg:gap-16">
              <div className="flex-shrink-0 w-full sm:w-1/2 rounded-2xl overflow-hidden shadow-xl border-4 border-gray-100">
                <div className="h-64 sm:h-96 w-full flex items-center justify-center bg-gray-100 text-gray-400 text-sm">
                  [Placeholder: Screenshot of the app download page]
                </div>
              </div>
              <div className="sm:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-extrabold text-green-600">01</div>
                  <h3 className="text-2xl text-gray-200 font-semibold">Download the App</h3>
                </div>
                <p className="text-gray-200">
                  Find our app on the App Store or Google Play. It's the easiest way to browse menus and order from local eateries.
                </p>
                <div className="flex gap-4 mt-6">
                  <a href="#" className="flex items-center bg-[#206606] text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                    <Smartphone className="w-5 h-5 mr-2" /> App Store
                  </a>
                  <a href="#" className="flex items-center bg-[#206606] text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                    <Smartphone className="w-5 h-5 mr-2" /> Google Play
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row-reverse items-center gap-8 lg:gap-16">
              <div className="flex-shrink-0 w-full sm:w-1/2 rounded-2xl overflow-hidden shadow-xl border-4 border-gray-100">
                <div className="h-64 sm:h-96 w-full flex items-center justify-center bg-gray-100 text-gray-400 text-sm">
                  [Placeholder: Screenshot of the menu browsing screen]
                </div>
              </div>
              <div className="sm:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-extrabold text-green-600">02</div>
                  <h3 className="text-2xl text-gray-200 font-semibold">Browse & Order</h3>
                </div>
                <p className="text-gray-200">
                  Explore a wide variety of cuisines, add your favorites to the cart, and securely place your order.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8 lg:gap-16">
              <div className="flex-shrink-0 w-full sm:w-1/2 rounded-2xl overflow-hidden shadow-xl border-4 border-gray-100">
                <div className="h-64 sm:h-96 w-full flex items-center justify-center bg-gray-100 text-gray-400 text-sm">
                  [Placeholder: Screenshot of the delivery tracking screen]
                </div>
              </div>
              <div className="sm:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-extrabold text-green-600">03</div>
                  <h3 className="text-2xl text-gray-100 font-semibold">Track & Enjoy</h3>
                </div>
                <p className="text-gray-200">
                  Follow your rider in real-time and get updates until your hot, fresh meal is delivered to your door.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action for Partners */}
      <section className="py-20 bg-gray-200 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg ">Whether you're a rider, a partner, or looking to join our team, we have a place for you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerships.map((partnership, index) => (
              <div key={index} className="p-8 rounded-2xl bg-white bg-opacity-10 backdrop-blur-sm text-center transform transition-transform duration-300 hover:scale-105">
                <div className="flex justify-center mb-6">
                  {partnership.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{partnership.title}</h3>
                <p className="text-gray-600 mb-8">{partnership.description}</p>
                <button className={`w-full py-3 rounded-xl font-bold transition-colors ${partnership.buttonColor}`}>
                  {partnership.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
