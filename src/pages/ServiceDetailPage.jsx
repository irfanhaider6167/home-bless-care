import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Phone,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Clock,
  MapPin,
  Send,
  Banknote,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_DATA,
  DUTY_SHIFTS,
} from "../data/servicesData";

export default function ServiceDetailPage({ onOpenWhatsApp }) {
  const { slug } = useParams();
  const service = SERVICES_DATA.find((item) => item.slug === slug);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    shift: DUTY_SHIFTS[0],
    notes: "",
  });

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Service Not Found</h1>
        <p className="text-slate-600 mt-2">
          The service page you are looking for does not exist.
        </p>
        <Link
          to="/services"
          className="mt-5 px-5 py-2.5 rounded-xl bg-teal-700 text-white font-semibold text-sm"
        >
          Back to All Services
        </Link>
      </div>
    );
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nBooking Inquiry from Service Page:\n\n*Service:* ${service.title}\n*Package Range:* ${service.salaryDisplay}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Sector/Area:* ${formData.area}\n*Duty Shift:* ${formData.shift}\n*Notes:* ${formData.notes || "N/A"}`;
    onOpenWhatsApp(msg);
  };

  const otherServices = SERVICES_DATA.filter((item) => item.id !== service.id);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Breadcrumb & Hero Banner */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-teal-200 hover:text-white text-sm font-medium mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                {service.tag} • Islamabad & Rawalpindi
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold">
                <Banknote className="w-3.5 h-3.5 text-emerald-300" />
                {service.salaryDisplay}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {service.title} in Islamabad & Rawalpindi
            </h1>
            <p className="text-base sm:text-lg text-teal-100/90 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar Booking Form */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Detailed Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Service Banner Image */}
            {service.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            )}

            {/* Market Salary Packages Card */}
            <div className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-lg sm:text-xl">
                <Banknote className="w-6 h-6 text-emerald-600" />
                <h2>Monthly Salary Packages (Islamabad & Rawalpindi Market)</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {service.salaryPackages.map((pkg, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200"
                  >
                    <div className="text-xs font-bold text-slate-600 uppercase">
                      {pkg.shift}
                    </div>
                    <div className="text-lg font-extrabold text-emerald-900 mt-1">
                      {pkg.rate}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-500">*{service.salaryNote}</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Service Overview
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {service.longDescription}
              </p>

              <h3 className="text-lg font-bold text-slate-900 pt-2">
                What Is Included in {service.title}:
              </h3>
              <ul className="space-y-3">
                {service.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {service.idealFor && (
                <>
                  <h3 className="text-lg font-bold text-slate-900 pt-2">
                    Ideal For:
                  </h3>
                  <ul className="space-y-2.5">
                    {service.idealFor.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Trust Guarantees */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <ShieldCheck className="w-6 h-6 text-teal-700 mb-2" />
                <h4 className="font-bold text-sm text-slate-900">
                  CNIC Verified
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  Complete background & identity check before placement.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <Clock className="w-6 h-6 text-teal-700 mb-2" />
                <h4 className="font-bold text-sm text-slate-900">
                  24/7 Availability
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  12-hour day/night shifts and 24-hour live-in staff.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <MapPin className="w-6 h-6 text-teal-700 mb-2" />
                <h4 className="font-bold text-sm text-slate-900">
                  {BUSINESS_INFO.sector} Office
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            {/* Other Services Links */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-lg text-slate-900 mb-4">
                Other Services by {BUSINESS_INFO.shortName}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {otherServices.map((other) => (
                  <Link
                    key={other.id}
                    to={`/service/${other.slug}`}
                    className="p-3 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 text-sm font-semibold text-slate-800 transition flex items-center justify-between"
                  >
                    <span>{other.title}</span>
                    <span className="text-xs text-emerald-700 font-bold">
                      {other.salaryDisplay.split(" ")[0]}{" "}
                      {other.salaryDisplay.split(" ")[1]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded">
                Instant WhatsApp Booking
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">
                Book {service.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
                Package Range:{" "}
                <strong className="text-emerald-800">
                  {service.salaryDisplay}
                </strong>
              </p>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile / WhatsApp Number *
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

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sector / Society (Islamabad or Rawalpindi) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. F-11, F-10, DHA Phase 2, Bahria Phase 7"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Duty Shift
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

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Male/Female staff preference or patient details..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Request on WhatsApp
                </button>
              </form>

              <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  Direct Call: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
