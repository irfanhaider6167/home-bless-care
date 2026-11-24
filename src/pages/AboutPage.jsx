import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  UserCheck,
  Award,
  HeartHandshake,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import { BUSINESS_INFO } from "../data/servicesData";

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "Original CNIC & NADRA Verification",
    description:
      "Every nurse, attendant, house maid, cook, and nanny submits verified CNIC records and permanent residential address proof before registration.",
  },
  {
    step: "02",
    title: "Guarantor & Reference Check",
    description:
      "We obtain verified guarantor details and previous work references to ensure complete safety and accountability inside your home.",
  },
  {
    step: "03",
    title: "Skill & Medical Assessment",
    description:
      "Nursing staff are evaluated on vital monitoring, IV/drip care, and patient handling, while cooks, maids, and nannies are screened for hygiene and experience.",
  },
  {
    step: "04",
    title: "Instant Replacement Guarantee",
    description:
      "If a staff member needs urgent leave or does not match your household routine, our F-11/1 Islamabad office arranges a prompt replacement.",
  },
];

export default function AboutPage({ onOpenWhatsApp }) {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-800/80 border border-teal-600/50 text-teal-200 text-xs font-semibold mb-4">
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
            About {BUSINESS_INFO.shortName}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Trusted Home Nursing & Verified Domestic Care in Islamabad
          </h1>
          <p className="text-teal-100/90 mt-4 text-sm sm:text-base leading-relaxed">
            Operating from <strong>{BUSINESS_INFO.address}</strong>,{" "}
            {BUSINESS_INFO.name} connects families in Islamabad and Rawalpindi
            with compassionate medical caregivers and reliable household staff.
          </p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
              Our Mission & Commitment
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Bringing Hospital-Grade Care & Peace of Mind to Your Home
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Inviting a nurse, elder care attendant, house maid, cook, or
              babysitter into your home requires complete trust. At{" "}
              <strong>{BUSINESS_INFO.name}</strong>, we bridge the gap between
              families who need dependable care and trained, background-verified
              professionals.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Whether you are caring for recovering patients after surgery,
              supporting elderly parents, or managing a busy household in
              Islamabad or Rawalpindi, our team provides personalized 12-hour
              and 24-hour live-in staffing solutions.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                Male & Female Nursing Staff
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                Verified House Maids & Cooks
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                Trained Newborn & Child Nannies
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                Registered {BUSINESS_INFO.sector} Office
              </div>
            </div>
          </div>

          {/* Office Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-5">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Visit or Contact Our Head Office
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Clients are always welcome to visit our Islamabad office to
                discuss patient care plans or interview domestic staff in
                person.
              </p>

              <div className="space-y-3 pt-2 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      Office Address:
                    </span>
                    <span className="text-slate-600">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      24/7 Helpline & WhatsApp:
                    </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="text-teal-700 font-semibold hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      Service Hours:
                    </span>
                    <span className="text-slate-600">
                      {BUSINESS_INFO.hours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() =>
                    onOpenWhatsApp(
                      `Assalam-o-Alaikum ${BUSINESS_INFO.name}! I would like to discuss staff requirements.`,
                    )
                  }
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </button>
                <Link
                  to="/services"
                  className="flex-1 py-3 px-4 rounded-xl border border-teal-700 text-teal-700 hover:bg-teal-50 font-bold text-sm text-center transition"
                >
                  View Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Verification Process */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-teal-700 font-bold text-xs uppercase tracking-widest">
              Safety & Quality Assurance
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Our 4-Step Staff Verification Process
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              We strictly screen every medical caregiver and domestic helper
              before assigning them to your family.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VERIFICATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-slate-50 rounded-2xl border border-slate-200/90 p-6 relative"
              >
                <span className="inline-block text-xs font-extrabold text-teal-700 bg-teal-100 px-3 py-1 rounded-full mb-4">
                  Step {item.step}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-teal-900 text-white rounded-2xl p-6">
            <ShieldCheck className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">Family Safety First</h3>
            <p className="text-sm text-teal-100/85">
              Complete documentation and office record of every staff member
              deployed at your home.
            </p>
          </div>
          <div className="bg-teal-900 text-white rounded-2xl p-6">
            <UserCheck className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">Dignified Care</h3>
            <p className="text-sm text-teal-100/85">
              Trained attendants who treat senior citizens, patients, and
              children with genuine respect.
            </p>
          </div>
          <div className="bg-teal-900 text-white rounded-2xl p-6">
            <Award className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">Transparent Packages</h3>
            <p className="text-sm text-teal-100/85">
              Clear daily, shift-based, and monthly charges with no hidden fees.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
