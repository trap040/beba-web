import React from 'react';

export default function EarnSection() {
  return (
    <section className="bg-gradient-to-r from-[#206606] to-green-600 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
          
          <img
            src="/driver-main.png" 
            alt="Smiling driver"
            className="absolute w-3/4 h-3/4 object-cover rounded-3xl shadow-xl z-20"
          />
          
          
          <img
            src="/driver-schedule.png" 
            alt="Person checking schedule on phone"
            className="absolute w-1/3 h-1/3 object-cover rounded-xl shadow-lg -top-4 left-0 transform -rotate-6 z-10"
          />
          
          <img
            src="/driver-community.png" 
            alt="Group of drivers interacting"
            className="absolute w-1/3 h-1/3 object-cover rounded-xl shadow-lg bottom-0 right-0 transform rotate-12 z-10"
          />
          
          <img
            src="/team.png" 
            alt="Team"
            className="absolute w-1/4 h-1/4 object-cover rounded-lg shadow-md -bottom-8 left-1/4 transform -rotate-3 z-0"
          />
        </div>

        <div className="space-y-8 text-center lg:text-left">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            <span className="text-green-200">Drive Your Future.</span> <br className="block sm:hidden"/>Earn On Your Terms.
          </h2>
          <p className="text-lg lg:text-xl max-w-xl mx-auto lg:mx-0">
            Join our dynamic fleet of partners. Unlock the freedom to set your own hours, navigate your earnings, and become an essential part of our growing community. It's more than a ride, it's your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-white text-[#206606] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Download App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}