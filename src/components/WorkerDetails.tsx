import React, { useState } from "react";
import { Worker, HealthRecord } from "../types";
import WorkerCard from "./WorkerCard";
import { 
  ArrowLeft, FileText, Stethoscope, Sparkles, AlertCircle, Calendar, 
  MapPin, Phone, Heart, Activity, BadgeAlert, Plus, RefreshCw, Volume2 
} from "lucide-react";

interface WorkerDetailsProps {
  worker: Worker;
  records: HealthRecord[];
  onBack: () => void;
  onAddLog: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

export default function WorkerDetails({ worker, records, onBack, onAddLog, onDelete, onEdit }: WorkerDetailsProps) {
  const [smartSummary, setSmartSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    setSmartSummary("");
    try {
      const res = await fetch("/api/generate-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ workerId: worker.id })
      });
      const data = await res.json();
      if (data.summary) {
        setSmartSummary(data.summary);
        setIsSimulated(!!data.isSimulated);
      } else {
        setSmartSummary("Failed to generate summary: " + (data.error || "Unknown error"));
      }
    } catch (err: any) {
      setSmartSummary("Error: " + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpeechAdvice = (text: string, language: string) => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    const langCodeMap: { [key: string]: string } = {
      "Bengali": "bn-IN",
      "Hindi": "hi-IN",
      "Odia": "or-IN",
      "Assamese": "as-IN",
      "English": "en-IN",
      "Malayalam": "ml-IN"
    };
    utterance.lang = langCodeMap[language] || "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Back Header navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/20 p-4 rounded-2xl border border-slate-800/80">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Registry List</span>
        </button>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={onEdit}
            className="flex-1 sm:flex-initial text-center px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg text-xs font-bold transition-all active:scale-95"
          >
            Edit Profile
          </button>
          <button
            onClick={onDelete}
            className="flex-1 sm:flex-initial text-center px-4 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 rounded-lg text-xs font-bold transition-all active:scale-95"
          >
            Delete Worker
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Worker Profile & Digital Health ID Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Digital Health ID Card
            </h3>
            <WorkerCard worker={worker} />
          </div>

          {/* Quick Demographics info list */}
          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md space-y-3 text-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800/60 pb-1.5">
              Extended Profile Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-slate-300">
              <div>
                <span className="text-slate-500 font-semibold block">Mobile Phone</span>
                <span className="font-mono">{worker.phone}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Employment Sector</span>
                <span>{worker.occupationType}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Blood Group</span>
                <span className="text-rose-400 font-bold">{worker.bloodGroup}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Host District</span>
                <span>{worker.currentLocationInKerala}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Allergies</span>
                <span className="text-slate-300 truncate" title={worker.allergies.join(", ")}>
                  {worker.allergies.join(", ")}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Chronic Conditions</span>
                <span className="text-slate-300 truncate" title={worker.chronicConditions.join(", ")}>
                  {worker.chronicConditions.join(", ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Gemini Clinical Smart Summary & Health consultations logs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Gemini AI Summary panel */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-teal-950/30 p-5 rounded-2xl border border-teal-500/20 shadow-xl space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-400 bg-teal-500/10 border border-teal-500/15 px-2 py-0.5 rounded">
                  <Sparkles className="w-3 h-3 text-teal-400" />
                  <span>Gemini AI Clinician Brief</span>
                </span>
                <h4 className="text-sm font-bold text-slate-100">Smart Health Summary Card</h4>
              </div>
              <button
                onClick={handleGenerateSummary}
                disabled={isGenerating}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 hover:border-teal-400 text-teal-400 hover:text-teal-300 rounded-lg text-[10px] font-bold transition-all active:scale-95"
              >
                {isGenerating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{smartSummary ? "Re-generate" : "Generate Brief"}</span>
              </button>
            </div>

            {smartSummary ? (
              <div className="space-y-2 text-slate-300 text-xs leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-teal-500/10 relative overflow-hidden">
                <p className="whitespace-pre-line font-medium">{smartSummary}</p>
                {isSimulated && (
                  <p className="text-[9px] text-slate-500 italic border-t border-slate-900 pt-1.5 mt-2">
                    * Interactive fallback generated. Add your real GEMINI_API_KEY to secrets to activate conversational NHM analysis.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed italic">
                No summary generated yet. Click "Generate Brief" to run a Gemini clinical audit on this worker's health records, allergies, and occupational hazard risk factors.
              </p>
            )}
          </div>

          {/* Consultation History */}
          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-md space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-teal-400" />
                <span>Consultation & EHR Logs</span>
              </h4>
              <button
                onClick={onAddLog}
                className="flex items-center gap-1 px-3 py-1 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-lg text-xs font-bold transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Consultation</span>
              </button>
            </div>

            {records.length === 0 ? (
              <div className="py-12 text-center text-slate-500 italic text-xs">
                No health logs recorded for this worker yet. Click "Add Consultation" to create their first checkup profile.
              </div>
            ) : (
              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                {records.map((rec) => (
                  <div key={rec.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 space-y-3 hover:border-slate-800 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 font-bold block">{rec.id}</span>
                        <h5 className="font-bold text-xs text-slate-200 mt-0.5">{rec.diagnosis}</h5>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3 text-teal-400" />
                          <span>{rec.date} — {rec.clinicLocation}</span>
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        rec.occupationalHazardRisk === "High" 
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                          : rec.occupationalHazardRisk === "Medium"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          : "bg-teal-500/10 text-teal-400 border-teal-500/20"
                      }`}>
                        {rec.occupationalHazardRisk} Risk
                      </span>
                    </div>

                    {/* Vitals row */}
                    <div className="grid grid-cols-4 gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-850/40 text-[11px] text-center">
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">BP</span>
                        <span className="font-mono text-slate-200 font-bold">{rec.vitals.bloodPressure}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">Pulse</span>
                        <span className="font-mono text-slate-200 font-bold">{rec.vitals.heartRate} bpm</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">Temp</span>
                        <span className="font-mono text-slate-200 font-bold">{rec.vitals.temperature} °F</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">Weight</span>
                        <span className="font-mono text-slate-200 font-bold">{rec.vitals.weight || "N/A"} kg</span>
                      </div>
                    </div>

                    {/* Symptoms */}
                    <div className="text-[11px] leading-relaxed">
                      <strong className="text-slate-400 block mb-0.5">Reported Symptoms:</strong>
                      <p className="text-slate-300 italic">"{rec.symptoms}"</p>
                    </div>

                    {/* Treatment Advice */}
                    <div className="text-[11px] leading-relaxed bg-slate-900/40 p-2.5 rounded-lg border border-slate-850/40">
                      <strong className="text-slate-400 block mb-0.5">Primary Treatment Guidance:</strong>
                      <p className="text-slate-300">{rec.treatmentAdvice}</p>

                      {/* Multilingual Translation Block */}
                      {rec.treatmentAdviceTranslated && (
                        <div className="mt-2.5 pt-2.5 border-t border-slate-850/80 space-y-1">
                          <div className="flex justify-between items-center text-[9px] uppercase tracking-wider font-bold">
                            <span className="text-teal-400">Translated advice ({rec.treatmentAdviceTranslated.language})</span>
                            <button
                              onClick={() => handleSpeechAdvice(rec.treatmentAdviceTranslated!.translation, rec.treatmentAdviceTranslated!.language)}
                              className="text-teal-400 hover:text-teal-300 flex items-center gap-0.5"
                              title="Listen translated advice"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Listen</span>
                            </button>
                          </div>
                          <p className="text-slate-200 leading-normal font-sans text-[11.5px]">
                            {rec.treatmentAdviceTranslated.translation}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Prescribed Medications */}
                    {rec.prescribedMedications && rec.prescribedMedications.length > 0 && (
                      <div className="space-y-1.5 text-[11px]">
                        <strong className="text-slate-400 block">Prescribed Medications:</strong>
                        <div className="grid grid-cols-1 gap-1">
                          {rec.prescribedMedications.map((med, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-slate-900 px-2 py-1 rounded">
                              <span className="font-bold text-slate-200">{med.name}</span>
                              <div className="space-x-2 text-slate-400 font-mono text-[10px]">
                                <span>{med.dosage}</span>
                                <span>•</span>
                                <span>{med.duration}</span>
                                {med.notes && (
                                  <>
                                    <span>•</span>
                                    <span className="italic">{med.notes}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Follow up log */}
                    {rec.followUpRequired && rec.followUpDate && (
                      <div className="text-[10px] text-amber-400 bg-amber-500/5 px-2 py-1.5 rounded-lg border border-amber-500/10 flex items-center gap-1.5">
                        <BadgeAlert className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Scheduled Follow-Up: <strong>{rec.followUpDate}</strong></span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
