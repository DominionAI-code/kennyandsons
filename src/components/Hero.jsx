"use client";
import React, { useState, useEffect } from "react";
import { MessageCircle, PhoneCall, ChevronRight } from "lucide-react";
// Fixed the import path to be relative to ensure successful resolution
import { BUSINESS_INFO } from "../constants/data";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // List of your 4 farm produce images from public/images/
  const images = [
    "/images/cashew.jpg",
    "/images/cocoa.jpg",
    "/images/maize.jpg",
    "/images/corn.jpg",
  ];

  const whatsappLink = `https://wa.me/${BUSINESS_INFO.phone}?text=Hello, I would like to inquire about your bulk agricultural produce.`;

  // Handle Slideshow Interval and initial loading state
  useEffect(() => {
    // Set loaded to true immediately to trigger entrance animations
    setIsLoaded(true);

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative h-screen min-h-[750px] w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Slideshow Layer */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-110"
                : "opacity-0 scale-100"
            }`}
            style={{
              backgroundImage: `url('${img}')`,
              // Using inline styles for the Ken Burns zoom effect timing
              transitionProperty: "opacity, transform",
              transitionDuration:
                index === currentSlide ? "5000ms, 12000ms" : "1000ms, 0ms",
              transitionTimingFunction: "ease-in-out, linear",
            }}
          />
        ))}

        {/* Cinematic Overlays: Multi-layered for maximum text legibility */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-black/20 to-black/50 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-6xl px-6 text-center text-white">
        {/* Animated Badge */}
        <div
          className={`inline-block mb-8 transition-all duration-1000 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="bg-white/10 backdrop-blur-md border border-white/20 text-orange-400 px-6 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.4em] shadow-2xl">
            Premium Nigerian Export Quality
          </span>
        </div>

        {/* Impactful Typography */}
        <h1
          className={`text-6xl md:text-9xl font-black leading-none mb-8 tracking-tighter transition-all duration-1000 delay-300 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="block drop-shadow-lg">KENNY EMMA</span>
          <span className="text-orange-500 italic drop-shadow-2xl">
            {" "}
            & SONS
          </span>
        </h1>

        <p
          className={`text-lg md:text-2xl text-gray-100 max-w-3xl mx-auto mb-12 leading-relaxed font-medium transition-all duration-1000 delay-500 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Connecting the world to Nigeria's finest harvest. We bridge the gap
          between local quality and global demand for
          <span className="text-white font-black px-2 decoration-orange-500 decoration-4 underline underline-offset-8">
            Cashew, Cocoa, Maize, & Grains.
          </span>
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-6 transition-all duration-1000 delay-700 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 bg-green-600 hover:bg-green-700 text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 shadow-[0_20px_50px_rgba(22,163,74,0.4)] hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
            <span>Order on WhatsApp</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </a>

          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 shadow-xl"
          >
            <PhoneCall className="w-6 h-6 text-orange-500" />
            <span>Call Office</span>
          </a>
        </div>
      </div>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-12 right-12 z-30 flex flex-col gap-3">
        {images.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              i === currentSlide ? "w-10 bg-orange-500" : "w-4 bg-white/20"
            }`}
          />
        ))}
      </div>

      {/* Visual Scroll Prompt */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4 opacity-40 animate-bounce">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white vertical-text">
          Scroll
        </span>
        <div className="w-[1.5px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
