"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { NAV_LINKS, BUSINESS_INFO } from "@/constants/data";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-xl py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a href="#" className="flex flex-col group no-underline">
          <span
            className={`text-2xl font-black tracking-tighter transition-colors duration-300 ${
              scrolled ? "text-green-900" : "text-white"
            }`}
          >
            KENNY EMMA <span className="text-orange-500">& SONS</span>
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-300 ${
              scrolled ? "text-gray-500" : "text-gray-300"
            }`}
          >
            Enterprise
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-xs font-bold uppercase tracking-[0.15em] hover:text-orange-500 transition-all duration-300 ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}

          <div className="h-5 w-[1px] bg-gray-400/30 mx-2" />

          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-lg shadow-green-900/20"
          >
            <Phone size={14} />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2.5 rounded-xl transition-all ${
            scrolled
              ? "text-gray-900 bg-gray-100"
              : "text-white bg-white/10 backdrop-blur-sm"
          }`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full md:hidden bg-white border-t border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-black text-green-900 flex justify-between items-center group"
                >
                  {link.label}
                  <ChevronRight
                    size={20}
                    className="text-orange-500 group-hover:translate-x-2 transition-transform"
                  />
                </a>
              ))}
              <div className="h-[1px] bg-gray-100 my-2" />
              <div className="grid grid-cols-1 gap-4">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-3 bg-gray-100 text-green-900 py-5 rounded-2xl font-black uppercase tracking-widest text-sm"
                >
                  <Phone size={20} /> Contact Office
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-3 bg-green-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-green-900/20"
                >
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
