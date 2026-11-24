import React from "react";
import { UserCheck, Award, Clock, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "../data/servicesData";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 bg-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold">
            Why Families Trust {BUSINESS_INFO.shortName}
          </h2>
          <p className="text-teal-200 mt-2 text-sm sm:text-base">
            Safety, dignity, and verified professionalism from our{" "}
            {BUSINESS_INFO.sector} {BUSINESS_INFO.city} office.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
            <UserCheck className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">CNIC & Police Verified</h3>
            <p className="text-sm text-teal-100/80">
              Every nurse, attendant, maid, cook, and nanny undergoes strict
              identity and reference verification.
            </p>
          </div>

          <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
            <Award className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">Trained Medical Staff</h3>
            <p className="text-sm text-teal-100/80">
              Experienced male & female nursing staff capable of handling
              elderly, paralyzed, and post-op patients.
            </p>
          </div>

          <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
            <Clock className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">Fast Replacement</h3>
            <p className="text-sm text-teal-100/80">
              If a staff member takes leave or you need a change, we arrange a
              prompt replacement without hassle.
            </p>
          </div>

          <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-6">
            <MapPin className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">
              Physical {BUSINESS_INFO.sector} Office
            </h3>
            <p className="text-sm text-teal-100/80">
              Visit our registered office at {BUSINESS_INFO.address} for
              face-to-face consultation and staff interviews.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
