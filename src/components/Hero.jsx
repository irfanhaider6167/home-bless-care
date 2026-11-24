import React, { useState } from "react";
import { Phone, ShieldCheck, ArrowRight, Send } from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_DATA,
  DUTY_SHIFTS,
} from "../data/servicesData";

export default function Hero({ onOpenWhatsApp }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    service: SERVICES_DATA[0].title,
    shift: DUTY_SHIFTS[0],
    notes: "",
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${BUSINESS_INFO.shortName}!\nNew Care Staff Request:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Sector/Area:* ${formData.area}\n*Service Needed:* ${formData.service}\n*Duty Shift:* ${formData.shift}\n*Details:* ${formData.notes || "N/A"}`;
    onOpenWhatsApp(msg);
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-800/80 border border-teal-600/50 text-teal-200 text-xs sm:text-sm font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Trusted Home Nursing & Verified Domestic Staff in{" "}
              {BUSINESS_INFO.city}
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Compassionate{" "}
              <span className="text-teal-300">Health Care, Nursing</span> &{" "}
              <span className="text-emerald-300">Home Staff</span> at Your
              Doorstep
            </h1>

            <p className="text-base sm:text-lg text-teal-100/90 max-w-2xl leading-relaxed">
              <strong>{BUSINESS_INFO.name}</strong> provides certified nurses,
              elder care attendants, patient care specialists, verified house
              maids, cooks, and baby sitters across Islamabad & Rawalpindi.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#booking-form"
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg transition flex items-center gap-2"
              >
                Book Care Staff Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-teal-800/80 max-w-xl">
              <div>
                <div className="text-2xl font-extrabold text-white">100%</div>
                <div className="text-xs text-teal-200">
                  CNIC & Background Verified
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">24/7</div>
                <div className="text-xs text-teal-200">
                  Day, Night & Live-in Shifts
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">
                  {BUSINESS_INFO.sector}
                </div>
                <div className="text-xs text-teal-200">
                  {BUSINESS_INFO.city} Office Support
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Booking Card */}
          <div id="booking-form" className="lg:col-span-5">
            <div className="bg-white text-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-100">
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded">
                  Fast Response • {BUSINESS_INFO.sector} Office
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  Request Nursing or Home Staff
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Fill the form below to send your requirement directly on
                  WhatsApp.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muhammad Ahmed"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03XX-XXXXXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sector / Area *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. F-11/1, DHA, Bahria"
                      value={formData.area}
                      onChange={(e) =>
                        setFormData({ ...formData, area: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Select Service *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                      {SERVICES_DATA.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Duty Timing
                    </label>
                    <select
                      value={formData.shift}
                      onChange={(e) =>
                        setFormData({ ...formData, shift: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                      {DUTY_SHIFTS.map((shift, idx) => (
                        <option key={idx} value={shift}>
                          {shift}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Condition or Staff Preference (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Male/Female staff preference or patient care details..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
