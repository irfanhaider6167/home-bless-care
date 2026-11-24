import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Send,
  HeartHandshake,
  Stethoscope,
  Home,
  Utensils,
  Baby,
  Users,
  CheckCircle2,
  UserCheck,
  Award,
  Clock,
  MapPin,
  Banknote,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_DATA,
  SERVICE_AREAS,
  DUTY_SHIFTS,
} from "../data/servicesData";

const ICON_MAP = {
  Users,
  Stethoscope,
  HeartHandshake,
  Home,
  Utensils,
  Baby,
};

export default function HomePage({ onOpenWhatsApp }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    service: SERVICES_DATA[0].title,
    shift: DUTY_SHIFTS[0],
    notes: "",
  });

  const filteredServices =
    activeFilter === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeFilter);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${BUSINESS_INFO.shortName}!\nNew Care Staff Request:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Sector/Area:* ${formData.area}\n*Service Needed:* ${formData.service}\n*Duty Shift:* ${formData.shift}\n*Details:* ${formData.notes || "N/A"}`;
    onOpenWhatsApp(msg);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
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
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg transition flex items-center gap-2"
                >
                  Explore Services & Rates
                  <ArrowRight className="w-4 h-4" />
                </Link>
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

            {/* Quick Booking Form */}
            <div className="lg:col-span-5">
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

      {/* Services Overview Section */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
            Transparent Islamabad & Rawalpindi Market Rates
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Complete Home Nursing & Domestic Care Solutions
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            View monthly salary packages, shift options, and book verified staff
            directly via WhatsApp.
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || HeartHandshake;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-300 transition flex flex-col justify-between group"
              >
                <div>
                  {/* Service Image */}
                  <Link
                    to={`/service/${service.slug}`}
                    className="block relative h-48 overflow-hidden bg-slate-100"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full bg-white/95 text-teal-800 shadow-sm">
                      {service.tag}
                    </span>
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <Link to={`/service/${service.slug}`}>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 hover:text-teal-700 transition">
                          {service.title}
                        </h3>
                      </Link>
                    </div>

                    {/* Market Salary Highlight */}
                    <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold">
                      <Banknote className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{service.salaryDisplay}</span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((feat, idx) => (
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
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <Link
                    to={`/service/${service.slug}`}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-teal-700 text-teal-700 hover:bg-teal-50 font-semibold text-sm text-center transition"
                  >
                    Packages & Details
                  </Link>
                  <button
                    onClick={() =>
                      onOpenWhatsApp(
                        `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\nI need booking details for:\n*Service:* ${service.title}\n*Package Range:* ${service.salaryDisplay}`,
                      )
                    }
                    className="flex-1 py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us Strip */}
      <section className="py-16 bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold">
              Why Families Trust {BUSINESS_INFO.shortName}
            </h2>
            <p className="text-teal-200 mt-2 text-sm sm:text-base">
              Verified staff, rapid replacement, and dedicated office support at{" "}
              {BUSINESS_INFO.address}.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
              <UserCheck className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="font-bold text-lg mb-1">CNIC & Police Verified</h3>
              <p className="text-sm text-teal-100/80">
                Strict identity and guarantor verification for every nurse,
                maid, cook, and nanny.
              </p>
            </div>
            <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
              <Award className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="font-bold text-lg mb-1">Trained Medical Staff</h3>
              <p className="text-sm text-teal-100/80">
                Qualified male & female nursing staff for elderly, paralyzed,
                and post-surgery patients.
              </p>
            </div>
            <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
              <Clock className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="font-bold text-lg mb-1">Fast Replacement</h3>
              <p className="text-sm text-teal-100/80">
                Immediate staff replacement guarantee if your assigned caregiver
                takes leave.
              </p>
            </div>
            <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
              <MapPin className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="font-bold text-lg mb-1">
                Physical {BUSINESS_INFO.sector} Office
              </h3>
              <p className="text-sm text-teal-100/80">
                Visit our registered office at {BUSINESS_INFO.address} for
                face-to-face staff interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas Preview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
              Twin Cities Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Sectors We Serve in Islamabad & Rawalpindi
            </h2>
          </div>
          <Link
            to="/areas"
            className="text-teal-700 font-bold text-sm hover:underline flex items-center gap-1"
          >
            View All Covered Sectors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_AREAS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
            >
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                {item.zone}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                {item.areas}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
