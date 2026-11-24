import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";
import { BUSINESS_INFO, SERVICES_DATA } from "../data/servicesData";
import FloatingContactBar from "./FloatingContactBar";

export default function Footer({ onOpenWhatsApp }) {
  return (
    <>
      <footer className="bg-slate-950 text-slate-300 pt-14 pb-24 sm:pb-14 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
            {/* Brand Info */}
            <div>
              <Link to="/" className="flex items-center gap-3 mb-3">
                <img
                  src="/images/logo.png"
                  alt="Home Bless Healthcare & Nursing Islamabad"
                  className="w-12 h-12 rounded-full object-contain bg-white p-0.5"
                />
                <span className="text-white font-extrabold text-lg">
                  {BUSINESS_INFO.shortName}
                </span>
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong>{BUSINESS_INFO.name}</strong> provides 24/7 certified
                home nursing, elder care, patient attendants, verified house
                maids, cooks, and babysitters across Islamabad, Rawalpindi,
                Punjab & KPK.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <h4 className="text-white font-bold text-base mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-teal-500" />
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-teal-500" />
                    All Services & Rates
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-teal-500" />
                    About & Verification
                  </Link>
                </li>
                <li>
                  <Link
                    to="/areas"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-teal-500" />
                    Service Areas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-teal-500" />
                    Contact & Office
                  </Link>
                </li>
              </ul>
            </div>

            {/* Individual Service Links */}
            <div>
              <h4 className="text-white font-bold text-base mb-4">
                Our Services
              </h4>
              <ul className="space-y-2 text-sm">
                {SERVICES_DATA.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/service/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 underline-offset-4 hover:underline transition"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & GBP Details */}
            <div>
              <h4 className="text-white font-bold text-base mb-4">
                Contact & Office
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-emerald-400 font-semibold hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-emerald-400 transition break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
              reserved.
            </p>
            <p>
              Serving Islamabad, Rawalpindi, Punjab & KPK • 24/7 Care Support
            </p>
          </div>
        </div>
      </footer>

      {/* Advanced Floating Call & WhatsApp Widget */}
      <FloatingContactBar onOpenWhatsApp={onOpenWhatsApp} />
    </>
  );
}
