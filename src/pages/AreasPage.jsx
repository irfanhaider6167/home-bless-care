import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICE_AREAS,
  SERVICES_DATA,
} from "../data/servicesData";

export default function AreasPage({ onOpenWhatsApp }) {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-800/80 border border-teal-600/50 text-teal-200 text-xs font-semibold mb-4">
            <MapPin className="w-4 h-4 text-emerald-400" />
            Islamabad & Rawalpindi Service Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Areas We Serve in Islamabad & Rawalpindi
          </h1>
          <p className="text-teal-100/90 mt-4 text-sm sm:text-base leading-relaxed">
            Dispatched directly from our head office at{" "}
            <strong>{BUSINESS_INFO.address}</strong>, our nurses, elder care
            attendants, house maids, cooks, and babysitters cover all major
            sectors and housing societies.
          </p>
        </div>
      </section>

      {/* Zones Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((zoneItem, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-teal-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {zoneItem.zone}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {zoneItem.areas}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>24/7 Home Nursing & Patient Care</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Elder Care & Senior Attendants</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Verified House Maid, Cook & Nanny</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100">
                <button
                  onClick={() =>
                    onOpenWhatsApp(
                      `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nI need care/domestic staff in *${zoneItem.zone}* (${zoneItem.areas}). Please share availability.`,
                    )
                  }
                  className="w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Request Staff in This Zone
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Service Links for Local SEO */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Popular Services in Your Sector
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select a service below to check shift timings and book via
                WhatsApp.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 bg-teal-50 px-3.5 py-2 rounded-lg border border-teal-200">
              <Clock className="w-4 h-4 text-teal-600" />
              Same-Day Dispatch in F-11, F-10, F-8, DHA & Bahria
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.id}
                to={`/service/${service.slug}`}
                className="p-4 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 flex items-center justify-between transition"
              >
                <span className="font-bold text-sm text-slate-800">
                  {service.title}
                </span>
                <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
              </Link>
            ))}
          </div>

          <div className="mt-10 bg-teal-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold">
                Not sure if we cover your street or society?
              </h3>
              <p className="text-sm text-teal-100 mt-1">
                Call or WhatsApp our {BUSINESS_INFO.sector} Islamabad desk for
                immediate assistance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-5 py-3 rounded-xl bg-white text-teal-950 font-bold text-sm flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <button
                onClick={() =>
                  onOpenWhatsApp(
                    `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I want to check staff availability in my area.`,
                  )
                }
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
