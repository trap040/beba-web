import Link from "next/link";
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Download, Smartphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/*<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-4 mb-8">
          <h3 className="text-4xl font-bold text-gray-900">
            Our <span className="text-[#206606]">Sister Companies</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our other ventures that complement our mission to enhance daily life through innovative services.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8">
          <Link href="#" className="group">
            <img
              src="./eats.png"
              alt="Sister Company A Logo"
              className="w-auto h-20 p-2 object-contain rounded-full shadow-md transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <Link href="#" className="group">
            <img
              src="./gas.png"
              alt="Sister Company B Logo"
              className="w-auto h-20 p-2 object-contain rounded-full shadow-md transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        </div>
      </div>*/}

      
      <div className="max-w-7xl border-t border-gray-200 mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <img
                src="/logo.png"
                alt="BebaFleet Logo"
                className="w-auto h-10 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-gray-600 leading-relaxed">
              Making every mile count with safe, reliable, and affordable rides across Nairobi and beyond.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600">
                <Phone className="w-4 h-4 text-[#206606]" />
                <span className="text-sm">+254795562487</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail className="w-4 h-4 text-[#206606]" />
                <span className="text-sm">info@bebafleet.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Services</h3>
            <div className="space-y-3">
              <Link href="/rides" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Beba Rides
              </Link>
              <Link href="/eats" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Beba Eats
              </Link>
              <Link href="/gas" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Beba Gas
              </Link>
              {/*<Link href="/intercity" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Intercity Travel
              </Link>*/}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Company</h3>
            <div className="space-y-3">
              <Link href="/about" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                About Us
              </Link>
              <Link href="/careers" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Careers
              </Link>
              <Link href="/press" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Press & Media
              </Link>
              <Link href="/blog" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Blog
              </Link>
              <Link href="/investors" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Investors
              </Link>
              <Link href="/sustainability" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Sustainability
              </Link>
            </div>
          </div>

          {/* Support & Legal */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Support</h3>
            <div className="space-y-3">
              <Link href="/help" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Help Center
              </Link>
              <Link href="/safety" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Safety
              </Link>
              <Link href="/driver" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Become a Driver
              </Link>
              <Link href="/cities" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Cities
              </Link>
              <Link href="/contact" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Contact Us
              </Link>
              <Link href="/lost-found" className="block text-gray-600 hover:text-[#206606] transition-colors duration-300">
                Lost & Found
              </Link>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Download the BebaFleet App</h3>
              <p className="text-gray-600">Available on iOS and Android</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/download/ios"
                className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors duration-300"
              >
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Link>
              <Link
                href="/download/android"
                className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors duration-300"
              >
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Follow Us</h3>
              <p className="text-gray-600">Stay connected for updates and offers</p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="https://facebook.com/bebafleet"
                className="w-10 h-10 bg-gray-200 hover:bg-[#206606] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://twitter.com/bebafleet"
                className="w-10 h-10 bg-gray-200 hover:bg-[#206606] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="https://instagram.com/bebafleet"
                className="w-10 h-10 bg-gray-200 hover:bg-[#206606] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://linkedin.com/company/bebafleet"
                className="w-10 h-10 bg-gray-200 hover:bg-[#206606] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600">
              <span>© {new Date().getFullYear()} BebaFleet. All rights reserved.</span>
              <div className="flex flex-wrap gap-4">
                <Link href="/privacy" className="hover:text-[#206606] transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-[#206606] transition-colors duration-300">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="hover:text-[#206606] transition-colors duration-300">
                  Cookie Policy
                </Link>
                <Link href="/accessibility" className="hover:text-[#206606] transition-colors duration-300">
                  Accessibility
                </Link>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Made with ❤️ in Nairobi, Kenya
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
