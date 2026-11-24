import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  HeartHandshake,
  Stethoscope,
  Home,
  Utensils,
  Baby,
  Users,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS_INFO, SERVICES_DATA } from "../data/servicesData";

const ICON_MAP = {
  Users,
  Stethoscope,
  HeartHandshake,
  Home,
  Utensils,
  Baby,
};

export default function Services({ onOpenWhatsApp }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredServices =
    activeFilter === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeFilter);

  const handleQuickServiceBook = (serviceTitle) => {
    const msg = `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nI need information and booking for:\n*Service:* ${serviceTitle}\nPlease share staff availability and charges.`;
    onOpenWhatsApp(msg);
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
          Our Specialized Services
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
          Complete Home Nursing & Domestic Care Solutions
        </h2>
        <p className="text-slate-600 mt-3 text-sm sm:text-base">
          From critical home nursing and elder care to verified house maids,
          cooks, and nannies—we provide trained, background-verified
          professionals tailored to your family.
        </p>

        {/* Filter Tabs */}
        <div className="inline-flex p-1.5 rounded-xl bg-slate-200/80 mt-6">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeFilter === "all"
                ? "bg-white text-teal-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Services ({SERVICES_DATA.length})
          </button>
          <button
            onClick={() => setActiveFilter("medical")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeFilter === "medical"
                ? "bg-white text-teal-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Nursing & Elder Care
          </button>
          <button
            onClick={() => setActiveFilter("domestic")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeFilter === "domestic"
                ? "bg-white text-teal-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Maid, Cook & Nanny
          </button>
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredServices.map((service) => {
          const IconComponent = ICON_MAP[service.iconName] || HeartHandshake;
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-xl hover:border-teal-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => handleQuickServiceBook(service.title)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book Service
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
                  title="Call Now"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
