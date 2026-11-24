import React from "react";
import { MapPin, Phone, Mail, Star } from "lucide-react";
import { BUSINESS_INFO, SERVICE_AREAS } from "../data/servicesData";

export default function AreasAndContact() {
  return (
    <section
      id="areas"
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left: Areas Covered & Contact Card */}
        <div>
          <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
            Service Coverage
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            Serving All Sectors of Islamabad & Rawalpindi
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
            Whether you need urgent home nursing care in {BUSINESS_INFO.sector}{" "}
            or a full-time house maid, cook, or babysitter in DHA or Bahria
            Town, our team dispatches verified staff promptly.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            {SERVICE_AREAS.map((area, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm"
              >
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-800">
                  {area}
                </span>
              </div>
            ))}
          </div>

          {/* Direct Contact Box */}
          <div
            id="contact"
            className="mt-8 bg-slate-900 text-white rounded-2xl p-6 space-y-4"
          >
            <h3 className="text-xl font-bold">
              Contact Our {BUSINESS_INFO.city} Office
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Office Address:</strong>
                  {BUSINESS_INFO.address}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 shrink-0" />
                <span>
                  <strong className="text-white">Phone / WhatsApp: </strong>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-emerald-300 font-semibold hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-3 break-all">
                <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                <span>
                  <strong className="text-white">Email: </strong>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-teal-200 hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Right: Google Map Embed */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Find Us on Google Maps
              </h3>
              <p className="text-xs text-slate-500">{BUSINESS_INFO.address}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              Verified Location
            </span>
          </div>
          <div className="w-full h-[400px] bg-slate-100">
            <iframe
              title={`${BUSINESS_INFO.name} ${BUSINESS_INFO.sector} ${BUSINESS_INFO.city}`}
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
    </section>
  );
}
