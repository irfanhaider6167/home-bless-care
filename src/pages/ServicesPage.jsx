import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  HeartHandshake,
  Stethoscope,
  Home,
  Utensils,
  Baby,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Banknote,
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

export default function ServicesPage({ onOpenWhatsApp }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredServices =
    activeFilter === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeFilter);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-teal-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Verified Nursing & Domestic Staff • Islamabad & Rawalpindi
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Services & Monthly Salary Packages
          </h1>
          <p className="text-teal-100/90 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Compare market-competitive monthly salary packages for 12-hour
            shifts and 24-hour live-in nurses, elder care attendants, house
            maids, cooks, and nannies.
          </p>

          <div className="inline-flex p-1.5 rounded-xl bg-teal-900/90 border border-teal-700/60 mt-8">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                activeFilter === "all"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-teal-100 hover:text-white"
              }`}
            >
              All Services ({SERVICES_DATA.length})
            </button>
            <button
              onClick={() => setActiveFilter("medical")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                activeFilter === "medical"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-teal-100 hover:text-white"
              }`}
            >
              Nursing & Elder Care
            </button>
            <button
              onClick={() => setActiveFilter("domestic")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                activeFilter === "domestic"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-teal-100 hover:text-white"
              }`}
            >
              Maid, Cook & Nanny
            </button>
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {filteredServices.map((service) => {
          const IconComponent = ICON_MAP[service.iconName] || HeartHandshake;
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="grid lg:grid-cols-12 items-stretch">
                {/* Service Image */}
                <div className="lg:col-span-4 bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>

                {/* Middle Info */}
                <div className="lg:col-span-4 p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        {service.tag}
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    {service.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Salary & Booking Box */}
                <div className="lg:col-span-4 bg-slate-50 p-6 border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800 uppercase tracking-wider">
                      <Banknote className="w-4 h-4 text-emerald-600" />
                      Monthly Salary Packages
                    </div>

                    <div className="space-y-2">
                      {service.salaryPackages.map((pkg, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-3 rounded-xl border border-slate-200/90"
                        >
                          <div className="text-xs font-semibold text-slate-500">
                            {pkg.shift}
                          </div>
                          <div className="text-sm sm:text-base font-extrabold text-emerald-800 mt-0.5">
                            {pkg.rate}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-500 leading-snug">
                      *{service.salaryNote}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() =>
                        onOpenWhatsApp(
                          `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nI want to book:\n*Service:* ${service.title}\n*Package Range:* ${service.salaryDisplay}\nPlease share available staff details.`,
                        )
                      }
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Book via WhatsApp
                    </button>

                    <Link
                      to={`/service/${service.slug}`}
                      className="w-full py-2.5 px-4 rounded-xl border border-teal-700 text-teal-700 hover:bg-teal-50 font-semibold text-sm transition flex items-center justify-center gap-1.5"
                    >
                      Full Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
