"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Reliable Sourcing",
      text: "Direct partnerships with farmers to ensure consistent quality.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Fair Pricing",
      text: "Competitive market rates for bulk export and local supply.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Trusted Partnership",
      text: "Long-term business relationships built on integrity.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-green-900 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-green-400 mb-4">
            About Us
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Connecting Bulk Buyers with High-Quality Farm Produce.
          </h3>
          <p className="text-green-100/80 text-lg leading-relaxed mb-10">
            KENNY EMMA & SONS ENTERPRISE is a leading name in the agricultural
            sector of Nigeria. Based in Kogi State, we serve as a vital link
            between the rich agricultural output of the Nigerian heartland and
            the demands of global industries. Our expertise lies in the
            efficient sourcing, handling, and supply of premium commodities.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <div className="bg-green-800 w-12 h-12 rounded-xl flex items-center justify-center text-orange-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-green-200/60 leading-tight">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-green-800/50">
            <img
              src="/images/cocoa1.jpg"
              alt="Farm storage bags"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative accents */}
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-orange-600 rounded-3xl -z-0 opacity-20 blur-2xl" />
          <div className="absolute -top-6 -left-6 w-48 h-48 bg-green-400 rounded-3xl -z-0 opacity-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
