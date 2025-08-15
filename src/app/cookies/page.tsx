// app/cookie-policy/page.tsx
import React from 'react';
import { Cookie, Info, Settings, ShieldQuestion, ArrowRight, Mail } from 'lucide-react'; // Importing relevant icons

export default function CookiePolicy() {
  return (
    <main className="min-h-screen bg-white text-gray-800 py-16">
      {/* Hero Section for Cookie Policy */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Cookie className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Our <span className="text-yellow-300">Cookie Policy</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            Understanding how BebaFleet uses cookies to enhance your journey and protect your privacy.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

        {/* What Are Cookies? */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Info className="w-10 h-10 text-[#206606]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">1. What Are Cookies?</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Like many professional websites, BebaFleet uses cookies. Cookies are small text files that are downloaded to your computer or mobile device when you visit a website. They allow the website to "remember" your actions or preferences over time, helping to make your Browse experience more efficient and tailored to you. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
            </p>
            <p className="text-md text-gray-600 mt-3 italic">
              "Ensuring a smoother, personalized digital ride for you."
            </p>
          </div>
        </div>

        {/* How We Use Cookies */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Settings className="w-10 h-10 text-blue-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">2. How We Use Cookies</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              BebaFleet uses cookies for a variety of reasons, detailed below. Unfortunately, in most cases, there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site. It is recommended that you leave on all cookies if you are not sure whether you need them or not, in case they are used to provide a service that you use.
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Types of Cookies We Use:</h3>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Strictly Necessary Cookies:</strong> These cookies are essential for the operation of our website, enabling core functionalities like secure login, managing your ride bookings, and accessing secure areas. The website cannot function properly without these cookies.
              </li>
              <li>
                <strong className="text-[#206606]">Analytical/Performance Cookies:</strong> We use these to understand how you use our website and app, allowing us to monitor and improve its performance. This helps us know which pages are most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous.
              </li>
              <li>
                <strong className="text-[#206606]">Functionality Cookies:</strong> These are used to recognize you when you return to our website or app. This enables us to personalize our content for you, greet you by name, and remember your preferences (for example, your choice of language or region).
              </li>
              <li>
                <strong className="text-[#206606]">Advertising/Targeting Cookies:</strong> These cookies record your visit to our website, the pages you have visited, and the links you have followed. We will use this information to make our website and the advertising displayed on it more relevant to your interests. We may also share this information with third parties for this purpose.
              </li>
            </ul>
          </div>
        </div>

        {/* Managing Your Cookie Preferences */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <ShieldQuestion className="w-10 h-10 text-yellow-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">3. Managing Your Cookie Preferences</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              You have the ability to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. Be aware that disabling cookies may affect the functionality of this and many other websites that you visit. Disabling cookies will usually result in also disabling certain functionality and features of the BebaFleet platform. Therefore, it is recommended that you do not disable cookies.
            </p>
            <p className="text-lg text-gray-700 mt-4 font-semibold">
              To manage your cookie settings:
            </p>
            <ul className="list-disc list-inside text-md text-gray-600 mt-2 space-y-1">
              <li>Consult your browser's help documentation for instructions on how to manage or disable cookies (e.g., Chrome, Firefox, Safari, Edge).</li>
              <li>Utilize "Do Not Track" features available in some browsers.</li>
            </ul>
            <p className="text-sm text-gray-500 mt-4">
              For more information on cookies and how to manage them, visit <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-[#206606] hover:underline">allaboutcookies.org</a>.
            </p>
          </div>
        </div>

        {/* Contact Information (Optional) */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Mail className="w-10 h-10 text-[#206606]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">4. Contact Us</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              If you have any questions about this Cookie Policy, please contact us at:
            </p>
            <a href="mailto:privacy@bebafleet.com" className="text-[#206606] hover:text-[#1a5505] font-bold text-xl flex items-center gap-2 mt-2 transition-colors duration-200">
              privacy@bebafleet.com <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

      </section>

      {/* Disclaimer/Additional Info */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm border-t border-gray-100 mt-12">
        <p className="mb-2">
          This Cookie Policy was last updated on July 22, 2025.
        </p>
        <p>
          BebaFleet reserves the right to modify this policy at any time. Any changes will be posted here.
        </p>
      </section>
    </main>
  );
}