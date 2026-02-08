"use client";
import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  ArrowUp,
  ChevronRight,
} from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS, PRODUCTS } from "@/constants/data";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0f0d] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Identity */}
          <div className="space-y-8">
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter leading-none">
                KENNY EMMA <span className="text-orange-500">& SONS</span>
              </span>
              <span className="text-[11px] uppercase tracking-[0.5em] font-bold text-green-700 mt-1">
                Enterprise
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              A premier leader in Nigerian agricultural commodity export and
              bulk supply. We bridge the gap between quality farm produce and
              global industrial needs.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-white flex items-center gap-2">
              <span className="w-8 h-[2px] bg-orange-500" /> Navigation
            </h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 flex items-center gap-2 group transition-all duration-300"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                    />
                    <span className="font-semibold text-sm">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Offerings */}
          <div>
            <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-white flex items-center gap-2">
              <span className="w-8 h-[2px] bg-orange-500" /> Our Produce
            </h4>
            <ul className="space-y-4">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href="#products"
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-semibold text-sm"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-white flex items-center gap-2">
              <span className="w-8 h-[2px] bg-orange-500" /> Get In Touch
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-green-900/30 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <MapPin size={18} />
                </div>
                <span className="text-sm text-gray-400 leading-snug font-medium">
                  {BUSINESS_INFO.address}
                </span>
              </li>
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-green-900/30 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <span className="text-sm text-gray-400 font-bold">
                  {BUSINESS_INFO.phone}
                </span>
              </li>
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-green-900/30 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <span className="text-sm text-gray-400 font-bold">
                  {BUSINESS_INFO.email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Scroll Back */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-[11px] uppercase tracking-[0.2em] font-bold text-center md:text-left">
            © {new Date().getFullYear()} Kenny Emma & Sons Enterprise. All
            Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-2xl transition-all duration-300"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-300 group-hover:text-orange-500 transition-colors">
              Back to top
            </span>
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-900/40 group-hover:-translate-y-1 transition-transform">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
