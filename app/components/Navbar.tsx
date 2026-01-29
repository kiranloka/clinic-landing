"use client";
import Link from "next/link";
import { Button } from "./ui/Button";
import { Activity, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simple mobile menu toggle
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              Health<span className="text-primary">Care</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              About Us
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Facilities & Services
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Career
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Patients & Visitors
            </Link>
            <Button>Contact Us</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full pb-4 shadow-lg">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <Link
              href="#"
              className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
            >
              About Us
            </Link>
            <Link
              href="#"
              className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
            >
              Facilities & Services
            </Link>
            <Link
              href="#"
              className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
            >
              Career
            </Link>
            <Link
              href="#"
              className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
            >
              Patients & Visitors
            </Link>
            <div className="pt-2">
              <Button className="w-full">Contact Us</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
