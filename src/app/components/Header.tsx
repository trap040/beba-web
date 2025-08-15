// components/Header.jsx
"use client";
import Link from "next/link";
import { useState, useEffect } from "react"; 
import { Menu, X, MapPin, Phone } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); 

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Effect to handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      // Check if the scroll position is past a certain threshold (e.g., 50px)
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    //scroll event listener
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]); // Depend on 'scrolled' to re-run effect only when its value changes

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm" // Increased transparency and blur
          : "bg-transparent border-transparent shadow-none" // Styles when at top
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo 
          <Link href="/" className="flex items-center space-x-2 group">
            <img
              src="/logo.png"
              alt="BebaFleet Logo"
              className="w-auto h-10 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>*/}

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`font-medium transition-colors duration-300 relative group ${
                scrolled ? "text-gray-700 hover:text-[#206606]" : "text-gray-200 hover:text-[#206606]"
              }`}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#206606] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/about"
              className={`font-medium transition-colors duration-300 relative group ${
                scrolled ? "text-gray-700 hover:text-[#206606]" : "text-gray-200 hover:text-[#206606]"
              }`}
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#206606] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/contact"
              className={`font-medium transition-colors duration-300 relative group ${
                scrolled ? "text-gray-700 hover:text-[#206606]" : "text-gray-200 hover:text-[#206606]"
              }`}
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#206606] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/cities"
              className={`font-medium transition-colors duration-300 relative group ${
                scrolled ? "text-gray-700 hover:text-[#206606]" : "text-2ray-900 hover:text-[#206606]"
              }`}
            >
              Cities
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#206606] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+254795562487"
              className={`flex items-center space-x-2 transition-colors duration-300 ${
                scrolled ? "text-gray-600 hover:text-[#206606]" : "text-gray-200 hover:text-[#206606]"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">Call Now</span>
            </a>
            <Link
              href="/doawnload"
              className="bg-[#206606] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#1a5505] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Download
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className={`w-6 h-6 ${scrolled ? "text-gray-600" : "text-gray-200"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white/80 backdrop-blur-lg"> {/* Also apply blur here */}
          <div className="px-4 py-4 space-y-4">
            <Link
              href="/"
              className="block text-gray-700 hover:text-[#206606] font-medium py-2 transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block text-gray-700 hover:text-[#206606] font-medium py-2 transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-[#206606] font-medium py-2 transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-4 border-t border-gray-100 space-y-3">
              <a
                href="tel:+254700000000"
                className="flex items-center space-x-2 text-gray-600 hover:text-[#206606] py-2 transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">Call Now</span>
              </a>
              <Link
                href="/book"
                className="block w-full bg-[#206606] text-white text-center px-6 py-3 rounded-full font-semibold hover:bg-[#1a5505] transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Ride
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}