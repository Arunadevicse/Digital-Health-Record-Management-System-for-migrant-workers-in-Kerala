import React from "react";
import { Worker } from "../types";
import { Heart, Shield, Phone, AlertCircle, MapPin, User, Activity, Download, Printer } from "lucide-react";

interface WorkerCardProps {
  worker: Worker;
}

export default function WorkerCard({ worker }: WorkerCardProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center">
      {/* Printable Digital Card Area */}
      <div 
        id={`health-card-${worker.id}`}
        className="w-full max-w-md bg-gradient-to-br from-teal-950 via-slate-900 to-emerald-950 text-white rounded-2xl p-6 shadow-2xl border border-teal-500/30 relative overflow-hidden print:border-black print:text-black print:bg-none print:shadow-none"
      >
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex justify-between items-start border-b border-teal-500/20 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <Heart className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider uppercase text-teal-400">Kerala State</h3>
              <p className="text-[10px] text-slate-400 font-medium">Interstate Migrant Digital Health ID</p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              SDG 3 Aligned
            </span>
            <p className="text-[10px] text-slate-500 mt-1 font-mono">{worker.id}</p>
          </div>
        </div>

        {/* Card Body */}
        <div className="grid grid-cols-3 gap-4">
          {/* Left Column: Photo Placeholder and QR Code */}
          <div className="col-span-1 flex flex-col items-center justify-between gap-3">
            {/* Simulated Photo */}
            <div className="w-24 h-24 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center justify-center overflow-hidden relative group">
              <User className="w-10 h-10 text-slate-500" />
              <div className="absolute bottom-0 w-full bg-teal-500/20 py-0.5 text-center">
                <span className="text-[8px] font-mono tracking-tight text-teal-300">AWAS EE</span>
              </div>
            </div>

            {/* QR Code (Pure CSS/SVG) */}
            <div className="bg-white p-1.5 rounded-lg border border-slate-700 w-16 h-16 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900">
                {/* Simulated QR Code matrix */}
                <rect x="0" y="0" width="25" height="25" fill="currentColor" />
                <rect x="5" y="5" width="15" height="15" fill="white" />
                <rect x="9" y="9" width="7" height="7" fill="currentColor" />

                <rect x="75" y="0" width="25" height="25" fill="currentColor" />
                <rect x="80" y="5" width="15" height="15" fill="white" />
                <rect x="84" y="9" width="7" height="7" fill="currentColor" />

                <rect x="0" y="75" width="25" height="25" fill="currentColor" />
                <rect x="5" y="80" width="15" height="15" fill="white" />
                <rect x="9" y="84" width="7" height="7" fill="currentColor" />

                {/* Random matrix blocks */}
                <rect x="35" y="5" width="10" height="10" fill="currentColor" />
                <rect x="55" y="10" width="10" height="20" fill="currentColor" />
                <rect x="35" y="25" width="20" height="10" fill="currentColor" />
                <rect x="40" y="45" width="15" height="15" fill="currentColor" />
                <rect x="65" y="45" width="15" height="10" fill="currentColor" />
                <rect x="30" y="65" width="10" height="15" fill="currentColor" />
                <rect x="50" y="75" width="20" height="10" fill="currentColor" />
                <rect x="80" y="40" width="10" height="15" fill="currentColor" />
                <rect x="85" y="65" width="10" height="15" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Right Column: Worker Details */}
          <div className="col-span-2 space-y-2.5 text-xs">
            <div>
              <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Full Name</label>
              <span className="font-bold text-slate-100 text-sm tracking-tight">{worker.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Age / Gender</label>
                <span className="font-semibold text-slate-200">{worker.age} / {worker.gender}</span>
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Blood Group</label>
                <span className="font-bold text-rose-400 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 inline text-rose-500" />
                  {worker.bloodGroup}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Home State</label>
                <span className="font-semibold text-teal-300">{worker.homeState}</span>
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Languages</label>
                <span className="text-[10px] text-slate-300 block truncate" title={worker.languagesSpoken.join(", ")}>
                  {worker.languagesSpoken.join(", ")}
                </span>
              </div>
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold block">Current Site in Kerala</label>
              <div className="flex items-center gap-1 text-slate-300 text-[11px] font-medium">
                <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span className="truncate">{worker.currentLocationInKerala}</span>
              </div>
            </div>

            <div>
              <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded ${
                worker.healthSchemeEnrolled 
                  ? "bg-teal-500/20 text-teal-300 border border-teal-500/30" 
                  : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
              }`}>
                <Shield className="w-3 h-3 shrink-0" />
                {worker.healthSchemeEnrolled ? "KASP / Awaz Insurance Enrolled" : "Insurance Pending Enrollment"}
              </span>
            </div>
          </div>
        </div>

        {/* Card Footer: Emergency and Allergies */}
        <div className="mt-4 pt-3 border-t border-teal-500/20 grid grid-cols-2 gap-4 text-[10px]">
          <div>
            <div className="flex items-center gap-1 text-slate-400 font-semibold mb-0.5">
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>EMERGENCY CONTACT</span>
            </div>
            <p className="text-slate-200 font-bold leading-tight">{worker.emergencyContact.name} ({worker.emergencyContact.relationship})</p>
            <p className="font-mono text-slate-300">{worker.emergencyContact.phone}</p>
          </div>
          <div>
            <div className="flex items-center gap-1 text-slate-400 font-semibold mb-0.5">
              <AlertCircle className="w-3 h-3 text-rose-500" />
              <span>CRITICAL ALLERGIES</span>
            </div>
            <p className="text-rose-400 font-semibold truncate leading-tight">
              {worker.allergies && worker.allergies.length > 0 && worker.allergies[0] !== "None"
                ? worker.allergies.join(", ")
                : "No known drug allergies"}
            </p>
            <p className="text-[8px] text-slate-500 font-mono">
              Worker Mobile: {worker.phone}
            </p>
          </div>
        </div>
      </div>

      {/* Print / Download Quick Actions */}
      <div className="mt-4 flex gap-3 print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg text-xs font-semibold text-slate-300 transition-all shadow-md active:scale-95"
        >
          <Printer className="w-4 h-4 text-teal-400" />
          <span>Print Physical Card</span>
        </button>
      </div>
    </div>
  );
}
