import React from "react";
import { Worker, HealthRecord } from "../types";
import { ShieldCheck, TrendingUp, Sparkles, HeartPulse, Scale, Activity, ArrowRight, BookOpen, AlertTriangle } from "lucide-react";

interface SdgDashboardProps {
  workers: Worker[];
  records: HealthRecord[];
}

export default function SdgDashboard({ workers, records }: SdgDashboardProps) {
  // 1. Calculations
  const totalWorkers = workers.length;
  const totalRecords = records.length;

  // SDG 3 Vitals
  const highRiskRecordsCount = records.filter(r => r.occupationalHazardRisk === "High").length;
  const mediumRiskRecordsCount = records.filter(r => r.occupationalHazardRisk === "Medium").length;
  const lowRiskRecordsCount = records.filter(r => r.occupationalHazardRisk === "Low").length;

  const totalRiskCount = highRiskRecordsCount + mediumRiskRecordsCount + lowRiskRecordsCount || 1;
  const highRiskPct = Math.round((highRiskRecordsCount / totalRiskCount) * 100);
  const mediumRiskPct = Math.round((mediumRiskRecordsCount / totalRiskCount) * 100);
  const lowRiskPct = Math.round((lowRiskRecordsCount / totalRiskCount) * 100);

  // SDG 10 Vitals
  const insuranceCoveredCount = workers.filter(w => w.healthSchemeEnrolled).length;
  const insurancePct = totalWorkers > 0 ? Math.round((insuranceCoveredCount / totalWorkers) * 100) : 0;

  // Language stats
  const statesDist: { [key: string]: number } = {};
  workers.forEach(w => {
    statesDist[w.homeState] = (statesDist[w.homeState] || 0) + 1;
  });

  // Unique languages
  const allLanguages = Array.from(new Set(workers.flatMap(w => w.languagesSpoken)));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* SDG 3: Good Health */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-wider text-rose-400 font-bold px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">
                SDG Goal 3
              </span>
              <h3 className="text-sm font-bold text-slate-100 mt-2">Good Health & Well-being</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Ensuring healthy lives & promoting well-being for all interstate workforce at risk.
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <HeartPulse className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-800/50 flex justify-between items-baseline">
            <div>
              <p className="text-2xl font-black text-rose-400 font-mono">{totalRecords}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Logged Health Checks</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-rose-300">{highRiskPct}% Risk Ratio</span>
              <p className="text-[9px] text-slate-500">Hazard-related cases</p>
            </div>
          </div>
        </div>

        {/* SDG 10: Reduced Inequalities */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-wider text-teal-400 font-bold px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20">
                SDG Goal 10
              </span>
              <h3 className="text-sm font-bold text-slate-100 mt-2">Reduced Inequalities</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Empowering migrants and reducing barriers by providing dialect-specific medicine logs.
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Scale className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-800/50 flex justify-between items-baseline">
            <div>
              <p className="text-2xl font-black text-teal-400 font-mono">{allLanguages.length}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Interstate Dialects Active</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-teal-300">{insurancePct}% Enrolled</span>
              <p className="text-[9px] text-slate-500">Awaz / State health card</p>
            </div>
          </div>
        </div>

        {/* SDG 8: Decent Work */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                SDG Goal 8
              </span>
              <h3 className="text-sm font-bold text-slate-100 mt-2">Decent Work & Safety</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Protecting labor rights & promoting safe and secure working environments for migrants.
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-800/50 flex justify-between items-baseline">
            <div>
              <p className="text-2xl font-black text-emerald-400 font-mono">{totalWorkers}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Active Work Profiles</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-emerald-300">
                {records.filter(r => r.sdg3Indicators.workplaceHygieneAwareness).length} Audits
              </span>
              <p className="text-[9px] text-slate-500">Work hygiene awareness</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart 1: SDG 3 - Clinical Diagnosis & Hazard Risk (Pure SVG) */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md space-y-4">
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Clinical Risks & Workplace Hazards (SDG 3.9)
            </h4>
            <p className="text-[10px] text-slate-500 mt-1">
              Distribution of clinical cases classified by work-safety risk exposures.
            </p>
          </div>

          {/* Interactive SVG Bar Graph */}
          <div className="relative h-44 flex items-end justify-around pb-6 border-b border-slate-800">
            {totalRecords === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-500 italic">
                No clinical records logged to compile metrics.
              </div>
            ) : (
              <>
                {/* High Risk Bar */}
                <div className="flex flex-col items-center gap-2 w-14">
                  <span className="text-[10px] font-mono font-bold text-rose-400">{highRiskRecordsCount}</span>
                  <div 
                    className="w-10 bg-rose-500/80 hover:bg-rose-400 rounded-t-md transition-all duration-300"
                    style={{ height: `${Math.max(highRiskPct * 1.2, 8)}px` }}
                  />
                  <span className="text-[9px] font-semibold text-slate-400">High Risk</span>
                </div>

                {/* Medium Risk Bar */}
                <div className="flex flex-col items-center gap-2 w-14">
                  <span className="text-[10px] font-mono font-bold text-amber-400">{mediumRiskRecordsCount}</span>
                  <div 
                    className="w-10 bg-amber-500/80 hover:bg-amber-400 rounded-t-md transition-all duration-300"
                    style={{ height: `${Math.max(mediumRiskPct * 1.2, 8)}px` }}
                  />
                  <span className="text-[9px] font-semibold text-slate-400">Medium Risk</span>
                </div>

                {/* Low Risk Bar */}
                <div className="flex flex-col items-center gap-2 w-14">
                  <span className="text-[10px] font-mono font-bold text-teal-400">{lowRiskRecordsCount}</span>
                  <div 
                    className="w-10 bg-teal-500/80 hover:bg-teal-400 rounded-t-md transition-all duration-300"
                    style={{ height: `${Math.max(lowRiskPct * 1.2, 8)}px` }}
                  />
                  <span className="text-[9px] font-semibold text-slate-400">Low Risk</span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-start gap-2 text-[10px] bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-slate-400">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Target 3.9 Alignment:</strong> Reducing illnesses and deaths caused by hazardous chemical inhalants, particulates, and construction/plywood machinery exposures.
            </span>
          </div>
        </div>

        {/* Chart 2: SDG 10 - Demographics & Languages (Horizontal representation) */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md space-y-4">
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Migrant State of Origin & Dialect Equity (SDG 10.2)
            </h4>
            <p className="text-[10px] text-slate-500 mt-1">
              Registered migrant workers categorized by their home states in India.
            </p>
          </div>

          {/* Demographic list with representation bars */}
          <div className="space-y-3 h-44 overflow-y-auto pr-1">
            {Object.keys(statesDist).length === 0 ? (
              <div className="flex items-center justify-center h-full text-xs text-slate-500 italic">
                No demographic data registered.
              </div>
            ) : (
              Object.entries(statesDist).map(([state, count]) => {
                const pct = Math.round((count / totalWorkers) * 100);
                return (
                  <div key={state} className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-medium text-slate-300">
                      <span>{state}</span>
                      <span className="text-teal-400 font-mono font-bold">{count} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div 
                        className="bg-teal-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex items-start gap-2 text-[10px] bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-slate-400">
            <BookOpen className="w-4 h-4 text-teal-400 shrink-0" />
            <span>
              <strong>Target 10.2 Alignment:</strong> Promoting linguistic, social, and economic inclusion of interstate migrant workers through localized clinic-translation audits.
            </span>
          </div>
        </div>
      </div>

      {/* Deep-dive SDG Targets Checklist */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Active SDG Integration Indicators</span>
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/60 space-y-2">
            <h5 className="font-bold text-teal-400">Goal 3: Good Health & Well-being</h5>
            <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
              <li>
                <strong className="text-slate-100">Target 3.8:</strong> Universal Health Coverage (UHC) access by monitoring free KASP and Awaz scheme registration.
              </li>
              <li>
                <strong className="text-slate-100">Target 3.c:</strong> Enhancing medical interpreter support and Mobile Health Units to diagnose communicable lung conditions.
              </li>
            </ul>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/60 space-y-2">
            <h5 className="font-bold text-teal-400">Goal 10 & 8: Decent Work & Reduced Inequalities</h5>
            <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
              <li>
                <strong className="text-slate-100">Target 10.7:</strong> Promoting safe, orderly, and responsible migration through verified State Clinical Registers.
              </li>
              <li>
                <strong className="text-slate-100">Target 8.8:</strong> Securing occupational safety via safety-mask alerts, hydration indices, and factory risk monitoring.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
