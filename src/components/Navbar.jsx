import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Clock, Menu, X } from "lucide-react";
import { BUSINESS_INFO } from "../data/servicesData";

export default function Navbar({ onOpenWhatsApp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-teal-700 font-bold border-b-2 border-teal-600 py-1 whitespace-nowrap"
      : "text-slate-700 hover:text-teal-600 transition py-1 whitespace-nowrap";

  const mobileNavLinkClass = ({ isActive }) =>
    isActive
      ? "block px-3 py-2.5 rounded-xl bg-teal-50 text-teal-800 font-bold"
      : "block px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold transition";

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-teal-900 text-teal-50 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>{BUSINESS_INFO.address}</span>
            </span>
            <span className="desktop-nav-only items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>{BUSINESS_INFO.hours}</span>
            </span>
          </div>
          <div>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="font-semibold text-white hover:text-teal-200 flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          {/* Official Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img
              src="/images/logo.png"
              alt="Home Bless Healthcare & Nursing Islamabad"
              className="w-12 h-12 rounded-full object-contain bg-white shadow-xs border border-slate-100"
            />
            <div>
              <span className="block font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                HOME <span className="text-amber-600">BLESS</span>
              </span>
              <span className="block text-[11px] font-bold text-teal-800 tracking-wide">
                Healthcare & Nursing Service
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Guaranteed Visible >= 768px) */}
          <nav className="desktop-nav-only items-center gap-5 lg:gap-7 text-sm font-semibold">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/areas" className={navLinkClass}>
              Areas
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Action Buttons (Guaranteed Visible >= 768px) */}
          <div className="desktop-nav-only items-center gap-2.5 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="group px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-900 border border-teal-200 hover:border-teal-900 text-teal-900 hover:text-white font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 shadow-xs whitespace-nowrap"
            >
              <span className="w-6 h-6 rounded-lg bg-teal-700 text-white group-hover:bg-emerald-500 group-hover:text-slate-950 flex items-center justify-center transition">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              onClick={() =>
                onOpenWhatsApp(
                  `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I want to inquire about home care / domestic staff.`,
                )
              }
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
              </span>
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
          </div>

          {/* Mobile Quick Icons + Hamburger Button (< 768px) */}
          <div className="mobile-nav-only items-center gap-1.5 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              aria-label="Call Now"
              className="p-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-800"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() =>
                onOpenWhatsApp(
                  `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I want to inquire about home care / domestic staff.`,
                )
              }
              aria-label="Chat on WhatsApp"
              className="p-2 rounded-xl bg-emerald-600 text-white shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 transition"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-only flex-col bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-xl">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Services & Rates
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              About & Verification
            </NavLink>
            <NavLink
              to="/areas"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Service Areas
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Contact & Office
            </NavLink>

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="py-2.5 px-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-teal-700" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp(
                    `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I need details about your services.`,
                  );
                }}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Now</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
