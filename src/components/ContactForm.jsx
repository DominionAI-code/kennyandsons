"use client";
import React, { useState, useEffect } from "react";
import {
  Send,
  MapPin,
  Phone,
  MessageSquare,
  Package,
  Globe,
  Clock,
  CheckCircle,
} from "lucide-react";
// Fixed the import path to a relative path to ensure successful resolution
import { BUSINESS_INFO, PRODUCTS } from "../constants/data";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    product: PRODUCTS[0].name,
    quantity: "",
    location: "",
    message: "",
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `*New Bulk Supply Request*%0A%0A` +
      `👤 *Name:* ${formData.name}%0A` +
      `📞 *Phone:* ${formData.phone}%0A` +
      `📦 *Product:* ${formData.product}%0A` +
      `⚖️ *Quantity:* ${formData.quantity}%0A` +
      `📍 *Location:* ${formData.location}%0A` +
      `💬 *Message:* ${formData.message || "No additional message"}`;

    window.open(`https://wa.me/${BUSINESS_INFO.phone}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-10 right-10 w-96 h-96 bg-green-600 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-black uppercase tracking-widest mb-6">
            <Globe size={14} /> Global Supply Chain
          </div>
          <h2
            className={`text-5xl md:text-7xl font-black text-green-950 mb-6 tracking-tighter transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Secure Your <span className="text-orange-600">Bulk Supply</span>
          </h2>
          <p className="text-gray-500 max-w-2xl text-lg font-medium leading-relaxed">
            Partner with Nigeria's most reliable agricultural exporter. Fill the
            form to receive a detailed quote directly on your WhatsApp within
            minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-stretch">
          {/* Left Side: Professional Info Panel */}
          <div
            className={`lg:col-span-5 flex flex-col transition-all duration-1000 delay-300 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="bg-green-950 rounded-[3rem] p-10 xl:p-14 text-white shadow-2xl flex-grow flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-500/20 blur-3xl rounded-full" />

              <div>
                <h3 className="text-3xl font-black mb-4 tracking-tight">
                  Direct Liaison
                </h3>
                <p className="text-green-200/60 mb-12 font-medium">
                  Connect with our logistics team for seamless farm-to-factory
                  delivery.
                </p>

                <div className="space-y-10">
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-orange-500 transition-all group-hover:bg-orange-500 group-hover:text-white">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-green-500 mb-1">
                        Regional HQ
                      </h4>
                      <p className="text-sm font-bold text-white/90 leading-relaxed">
                        {BUSINESS_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-orange-500 transition-all group-hover:bg-orange-500 group-hover:text-white">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-green-500 mb-1">
                        Direct Line
                      </h4>
                      <p className="text-2xl font-black text-white">
                        {BUSINESS_INFO.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-orange-500 transition-all group-hover:bg-orange-500 group-hover:text-white">
                      <Clock size={28} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-green-500 mb-1">
                        Response Time
                      </h4>
                      <p className="text-sm font-bold text-white/90">
                        Instant WhatsApp verification
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 bg-white/5 rounded-3xl p-6 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-orange-400 mb-2">
                  <CheckCircle size={18} />
                  <span className="font-black text-xs uppercase tracking-widest">
                    Certified Exporter
                  </span>
                </div>
                <p className="text-xs text-white/50 font-medium italic">
                  All produce undergoes rigorous quality checks before dispatch.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Modern Form */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 delay-500 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="bg-gray-50/50 backdrop-blur-sm rounded-[3rem] p-8 md:p-14 border border-gray-100 shadow-xl">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10"
              >
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Client Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Full name or Company"
                    className="w-full bg-white border-2 border-transparent focus:border-green-600 focus:shadow-lg focus:shadow-green-900/5 p-5 rounded-2xl outline-none transition-all font-bold text-gray-800"
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Mobile Contact
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+234..."
                    className="w-full bg-white border-2 border-transparent focus:border-green-600 focus:shadow-lg p-5 rounded-2xl outline-none transition-all font-bold text-gray-800"
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Selection
                  </label>
                  <div className="relative">
                    <select
                      className="w-full bg-white border-2 border-transparent focus:border-green-600 p-5 rounded-2xl outline-none transition-all font-black text-gray-700 appearance-none cursor-pointer"
                      onChange={(e) =>
                        setFormData({ ...formData, product: e.target.value })
                      }
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <Package
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                      size={20}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Total Quantity
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. 200 Metric Tons"
                    className="w-full bg-white border-2 border-transparent focus:border-green-600 p-5 rounded-2xl outline-none transition-all font-bold text-gray-800"
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: e.target.value })
                    }
                  />
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Destination
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Port or Warehouse location"
                    className="w-full bg-white border-2 border-transparent focus:border-green-600 p-5 rounded-2xl outline-none transition-all font-bold text-gray-800"
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
                    Specifications (Optional)
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Moisture content, packaging requirements, etc..."
                    className="w-full bg-white border-2 border-transparent focus:border-green-600 p-5 rounded-2xl outline-none transition-all font-bold text-gray-800 resize-none"
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="md:col-span-2 bg-green-700 hover:bg-green-800 text-white font-black uppercase tracking-[0.2em] py-6 rounded-2xl transition-all duration-300 shadow-2xl shadow-green-900/30 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-4 text-sm"
                >
                  Initialize Bulk Order <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
