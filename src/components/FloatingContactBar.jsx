import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  X,
  Send,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_INFO, SERVICES_DATA } from "../data/servicesData";

export default function FloatingContactBar({ onOpenWhatsApp }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    SERVICES_DATA[0].title,
  );
  const [customMessage, setCustomMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.phoneDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickSend = (e) => {
    e.preventDefault();
    const finalMsg = `Assalam-o-Alaikum ${BUSINESS_INFO.name}!\n\n*Service Needed:* ${selectedService}\n*Message:* ${
      customMessage.trim() ||
      "Please share available staff details and charges."
    }`;
    onOpenWhatsApp(finalMsg);
    setIsOpen(false);
    setCustomMessage("");
  };

  return (
    <>
      {/* ================= DESKTOP FLOATING WIDGET ================= */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3">
        {/* Expandable Quick-Chat Popup Card */}
        {isOpen && (
          <div className="w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
            {/* Popup Header */}
            <div className="bg-gradient-to-r from-teal-900 to-emerald-800 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-extrabold text-sm">
                    HB
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-teal-900 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">
                    {BUSINESS_INFO.shortName} Desk
                  </h4>
                  <p className="text-[11px] text-emerald-200 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" /> Online • Replies in 2 mins
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-teal-100 hover:text-white transition"
                aria-label="Close Chat Widget"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="p-4 bg-slate-50 space-y-3">
              {/* Welcome Bubble */}
              <div className="bg-white p-3 rounded-xl rounded-tl-none border border-slate-200/80 shadow-xs text-xs text-slate-700 leading-relaxed">
                Assalam-o-Alaikum! Need a nurse, elder care attendant, maid,
                cook, or babysitter in Islamabad/Rawalpindi? Select a service or
                call us directly.
              </div>

              {/* Direct Call + Copy Bar */}
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-700" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1 transition"
                  title="Copy Phone Number"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quick WhatsApp Form */}
              <form onSubmit={handleQuickSend} className="space-y-2.5 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Select Service:
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    {SERVICES_DATA.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title} ({service.salaryDisplay})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <textarea
                    rows="2"
                    placeholder="Sector (e.g. F-11, DHA) & shift details..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  Start WhatsApp Chat
                </button>
              </form>

              <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500 pt-0.5">
                <ShieldCheck className="w-3 h-3 text-teal-600" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>
        )}

        {/* Dual Floating Pill Buttons (Call + Interactive WhatsApp) */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="group flex items-center gap-2.5 bg-teal-900 hover:bg-teal-800 text-white px-4 py-3.5 rounded-full shadow-xl border border-teal-700/70 transition-all duration-200 hover:-translate-y-0.5"
            title={`Call ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone className="w-5 h-5 text-emerald-300" />
            <span className="font-bold text-sm">
              {BUSINESS_INFO.phoneDisplay}
            </span>
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3.5 rounded-full shadow-2xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            aria-label="Open WhatsApp Quick Chat"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <MessageCircle className="w-5 h-5" />
            <span className="font-bold text-sm">WhatsApp Us</span>
          </button>
        </div>
      </div>

      {/* ================= MOBILE STICKY BOTTOM ACTION BAR ================= */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t border-slate-200 p-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="py-3 px-3 rounded-xl bg-teal-900 active:bg-teal-950 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
          >
            <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>Call Now</span>
          </a>

          <button
            onClick={() =>
              onOpenWhatsApp(
                `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I need information about your home care / domestic staff services.`,
              )
            }
            className="py-3 px-3 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp Chat</span>
          </button>
        </div>
      </div>
    </>
  );
}
