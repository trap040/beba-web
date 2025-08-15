// app/accessibility/page.tsx
import React from 'react';
import { ShieldCheck, Brain,ArrowRight, Lightbulb, Mail } from 'lucide-react'; // Importing relevant icons

export default function Accessibility() {
  return (
    <main className="min-h-screen bg-white text-gray-800 py-16">
      {/* Hero Section for Accessibility */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Our Commitment to <span className="text-yellow-300">Inclusive Mobility</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            At BebaFleet, we believe accessibility is not a feature — it's a fundamental right for everyone in Nairobi and beyond.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

        {/* Commitment */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Brain className="w-10 h-10 text-[#206606]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">1. Our Unwavering Commitment</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              BebaFleet is dedicated to making our entire platform—from our mobile apps to our website and services—fully accessible to people of all abilities. We strive to adhere as closely as possible to the Web Content Accessibility Guidelines (WCAG) 2.1 at AA level, an international standard for web accessibility. This commitment is deeply embedded in our development process and user experience design.
            </p>
            <p className="text-md text-gray-600 mt-3 italic">
              "Every journey should be accessible to everyone."
            </p>
          </div>
        </div>

        {/* Ongoing Effort */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Lightbulb className="w-10 h-10 text-blue-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">2. A Journey of Continuous Improvement</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We understand that accessibility is an ongoing process, not a destination. Our team regularly reviews and updates our digital properties to enhance usability and compliance. This includes routine audits, user testing with diverse groups, and staying current with evolving accessibility best practices. We are continually investing in tools and training to ensure our platform evolves with the needs of our users.
            </p>
            <ul className="list-disc list-inside text-md text-gray-600 mt-4 space-y-1">
              <li>Regular accessibility audits and testing.</li>
              <li>Ongoing training for our development and design teams.</li>
              <li>Prioritizing accessibility fixes and enhancements.</li>
            </ul>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Mail className="w-10 h-10 text-yellow-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">3. Your Feedback Powers Our Progress</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Your insights are invaluable. If you encounter any barriers, have suggestions for improvement, or require assistance using any part of the BebaFleet platform due to a disability, please do not hesitate to reach out. We are committed to addressing all feedback promptly and making the necessary adjustments to ensure a seamless experience for everyone.
            </p>
            <p className="text-lg text-gray-700 mt-4 font-semibold">
              Contact us directly at:
            </p>
            <a href="mailto:accessibility@bebafleet.com" className="text-[#206606] hover:text-[#1a5505] font-bold text-xl flex items-center gap-2 mt-2 transition-colors duration-200">
              accessibility@bebafleet.com <ArrowRight className="w-5 h-5" />
            </a>
            <p className="text-sm text-gray-500 mt-2">
              We promise to address your concerns with the speed and dedication you expect from BebaFleet.
            </p>
          </div>
        </div>

      </section>

      {/* Disclaimer/Additional Info (Optional) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm border-t border-gray-100 mt-12">
        <p className="mb-2">
          This Accessibility Statement was last updated on July 22, 2025.
        </p>
        <p>
          BebaFleet is continuously working to improve the accessibility of its platform and services.
        </p>
      </section>
    </main>
  );
}