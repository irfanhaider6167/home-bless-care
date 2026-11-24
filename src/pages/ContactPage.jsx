import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Star,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_DATA,
  DUTY_SHIFTS,
} from "../data/servicesData";

export default function ContactPage({ onOpenWhatsApp }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    service: SERVICES_DATA[0].title,
    shift: DUTY_SHIFTS[0],
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nContact Page Inquiry:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Sector/Area:* ${formData.area}\n*Service:* ${formData.service}\n*Shift:* ${formData.shift}\n*Message:* ${formData.notes || "N/A"}`;
    onOpenWhatsApp(msg);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-800/80 border border-teal-600/50 text-teal-200 text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            24/7 Support • {BUSINESS_INFO.sector} Islamabad Office
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact {BUSINESS_INFO.shortName}
          </h1>
          <p className="text-teal-100/90 mt-4 text-sm sm:text-base leading-relaxed">
            Reach out via phone, WhatsApp, or visit our registered office at{" "}
            <strong>{BUSINESS_INFO.address}</strong> to book nurses, elder care
            attendants, house maids, cooks, or babysitters.
          </p>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact Information & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Phone / WhatsApp */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base">
                  Phone & WhatsApp
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 mb-2">
                  Available 24/7 for urgent bookings
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="text-teal-700 font-extrabold text-base hover:underline block"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              {/* Office Address */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base">
                  Office Location
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 mb-2">
                  Islamabad Head Office
                </p>
                <p className="text-slate-800 font-semibold text-sm">
                  {BUSINESS_INFO.address}
                </p>
              </div>

              {/* Email */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm sm:col-span-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="break-all">
                    <h2 className="font-bold text-slate-900 text-base">
                      Official Email
                    </h2>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-teal-700 font-semibold text-sm hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      <span>{BUSINESS_INFO.hours}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Google Business Location
                  </h3>
                  <p className="text-xs text-slate-500">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  F-11/1 Islamabad
                </span>
              </div>
              <div className="w-full h-[320px] bg-slate-100">
                <iframe
                  title={`${BUSINESS_INFO.name} Location Map`}
                  src={BUSINESS_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right: Direct Booking Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                Quick Staff Request
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                Send Us Your Care Requirement
              </h2>
              <p className="text-sm text-slate-500 mt-1 mb-6">
                Submit the form below and your details will open directly in
                WhatsApp for instant response.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03XX-XXXXXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sector / Society (Islamabad or Rawalpindi) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Street 5, F-11/1, DHA, Bahria Town"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service Needed *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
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
                    Patient Condition or Staff Requirements
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Write any specific instructions, male/female preference, or patient care details..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry on WhatsApp
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Prefer direct chat?</span>
                <button
                  onClick={() =>
                    onOpenWhatsApp(
                      `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I need urgent assistance.`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-emerald-700 font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  Open WhatsApp Directly
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
