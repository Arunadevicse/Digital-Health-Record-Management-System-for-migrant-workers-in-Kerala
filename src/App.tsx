import React, { useState, useEffect } from "react";
import { Worker, HealthRecord } from "./types";
import RegistrationForm from "./components/RegistrationForm";
import ClinicalLogForm from "./components/ClinicalLogForm";
import TranslationHub from "./components/TranslationHub";
import SdgDashboard from "./components/SdgDashboard";
import WorkerDetails from "./components/WorkerDetails";
import { 
  Users, Stethoscope, Languages, TrendingUp, Sparkles, Plus, 
  Search, ShieldAlert, Heart, Calendar, Building, MapPin, 
  Phone, UserCheck, AlertCircle, ShieldCheck, HeartHandshake
} from "lucide-react";

export default function App() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  
  // Tabs: 'registry' | 'translator' | 'sdg'
  const [activeTab, setActiveTab] = useState<"registry" | "translator" | "sdg">("registry");
  
  // Form Toggles
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAddingLog, setIsAddingLog] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState("All");
  const [filterSector, setFilterSector] = useState("All");

  // Notifications / Toasts
  const [toastMsg, setToastMsg] = useState("");

  // Initial Fetch
  const fetchAllData = async () => {
    try {
      const resW = await fetch("/api/workers");
      const dataW = await resW.json();
      setWorkers(dataW);

      const resR = await fetch("/api/health-records");
      const dataR = await resR.json();
      setRecords(dataR);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 4000);
  };

  const handleSaveWorker = async (workerData: any) => {
    try {
      const isEdit = !!workerData.id;
      const url = isEdit ? `/api/workers/${workerData.id}` : "/api/workers";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(workerData)
      });
      const savedWorker = await res.json();
      
      if (savedWorker.error) {
        showToast(`Error: ${savedWorker.error}`);
        return;
      }

      showToast(isEdit ? "Migrant worker profile modified successfully" : "New migrant worker registered in state directory");
      setIsRegistering(false);
      setEditingWorker(null);
      await fetchAllData();
      
      // Update selected worker view if editing
      if (isEdit && selectedWorker?.id === workerData.id) {
        setSelectedWorker(savedWorker);
      }
    } catch (err: any) {
      showToast(`Network error: ${err.message}`);
    }
  };

  const handleDeleteWorker = async (workerId: string) => {
    if (!window.confirm("Are you sure you want to delete this migrant worker profile and all their clinical health history?")) return;
    try {
      const res = await fetch(`/api/workers/${workerId}`, { method: "DELETE" });
      const data = await res.json();
      if (data.error) {
        showToast(`Error: ${data.error}`);
      } else {
        showToast("Worker profile deleted from State directory");
        setSelectedWorker(null);
        await fetchAllData();
      }
    } catch (err: any) {
      showToast(`Network error: ${err.message}`);
    }
  };

  const handleSaveClinicalLog = async (logData: any) => {
    try {
      // Auto-translate advice based on worker spoken language if GEMINI key exists,
      // or server endpoint handles it nicely.
      const primaryLang = selectedWorker?.languagesSpoken[0] || "Hindi";
      
      // We'll perform translation or let the backend do it. We'll ask the backend
      // for a translation of treatmentAdvice to the worker's primary dialect first
      let treatmentAdviceTranslated = undefined;
      try {
        const transRes = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: logData.treatmentAdvice,
            sourceLang: "English",
            targetLang: primaryLang,
            contextType: "medical_advice"
          })
        });
        const transData = await transRes.json();
        if (transData.translatedText) {
          treatmentAdviceTranslated = {
            language: primaryLang,
            translation: transData.translatedText
          };
        }
      } catch (transErr) {
        console.warn("Could not pre-translate treatment advice:", transErr);
      }

      const completeLog = {
        ...logData,
        treatmentAdviceTranslated
      };

      const res = await fetch("/api/health-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(completeLog)
      });
      const savedRecord = await res.json();

      if (savedRecord.error) {
        showToast(`Error: ${savedRecord.error}`);
        return;
      }

      showToast("Clinical health consultation logged & dialect advice processed");
      setIsAddingLog(false);
      await fetchAllData();
    } catch (err: any) {
      showToast(`Network error: ${err.message}`);
    }
  };

  // Filter computation
  const filteredWorkers = workers.filter((w) => {
    const matchesSearch = 
      w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.phone.includes(searchTerm);
    
    const matchesState = filterState === "All" || w.homeState === filterState;
    const matchesSector = filterSector === "All" || w.occupationType.includes(filterSector);

    return matchesSearch && matchesState && matchesSector;
  });

  const originStates = Array.from(new Set(workers.map((w) => w.homeState)));
  const occupationSectors = ["Construction", "Plywood", "Agriculture", "Brick", "Hospitality"];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-teal-500/30 selection:text-teal-200">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-5 right-5 z-50 bg-teal-500 text-slate-950 font-bold px-4 py-3 rounded-xl shadow-2xl border border-teal-400 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-5 h-5 shrink-0" />
          <span className="text-xs">{toastMsg}</span>
        </div>
      )}

      {/* Primary State Header Banner */}
      <header className="border-b border-slate-800 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <HeartHandshake className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white uppercase">Kerala State NHM</h1>
                <span className="text-[10px] bg-teal-500/20 text-teal-300 font-bold px-2 py-0.5 rounded border border-teal-500/30 font-mono">
                  Interstate Health Portal
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 font-medium">
                Digital Health Record Management & Clinical Translator for Migrant (Awaz) Workers • Aligned with SDG 3, 8 & 10
              </p>
            </div>
          </div>

          {/* Quick Metrics Badge in Header */}
          <div className="flex gap-4 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-[11px]">
            <div>
              <span className="text-slate-500 block text-[9px] uppercase font-bold">Total Registrants</span>
              <span className="font-black text-teal-400 font-mono">{workers.length} workers</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="text-slate-500 block text-[9px] uppercase font-bold">UHC Insurance Coverage</span>
              <span className="font-black text-teal-400 font-mono">
                {workers.length > 0 ? Math.round((workers.filter(w => w.healthSchemeEnrolled).length / workers.length) * 100) : 0}%
              </span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="text-slate-500 block text-[9px] uppercase font-bold">Clinical Logs</span>
              <span className="font-black text-teal-400 font-mono">{records.length} consultations</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-slate-800/80 gap-1 overflow-x-auto pb-px">
          <button
            onClick={() => {
              setSelectedWorker(null);
              setActiveTab("registry");
            }}
            className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs font-bold tracking-wide transition-all ${
              activeTab === "registry" && !selectedWorker
                ? "border-teal-500 text-teal-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Migrant Workers Registry</span>
          </button>
          
          <button
            onClick={() => {
              setSelectedWorker(null);
              setActiveTab("translator");
            }}
            className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs font-bold tracking-wide transition-all ${
              activeTab === "translator"
                ? "border-teal-500 text-teal-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Multilingual Translator Hub</span>
          </button>

          <button
            onClick={() => {
              setSelectedWorker(null);
              setActiveTab("sdg");
            }}
            className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs font-bold tracking-wide transition-all ${
              activeTab === "sdg"
                ? "border-teal-500 text-teal-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>SDG 3/8/10 Impact Metrics</span>
          </button>
        </div>

        {/* Views Router */}
        {selectedWorker ? (
          /* SINGLE WORKER DETAILS SUB-PAGE */
          isAddingLog ? (
            <ClinicalLogForm
              worker={selectedWorker}
              onSave={handleSaveClinicalLog}
              onCancel={() => setIsAddingLog(false)}
            />
          ) : (
            <WorkerDetails
              worker={selectedWorker}
              records={records.filter(r => r.workerId === selectedWorker.id)}
              onBack={() => setSelectedWorker(null)}
              onAddLog={() => setIsAddingLog(true)}
              onEdit={() => {
                setEditingWorker(selectedWorker);
                setIsRegistering(true);
              }}
              onDelete={() => handleDeleteWorker(selectedWorker.id)}
            />
          )
        ) : isRegistering ? (
          /* REGISTRATION / EDIT FORM */
          <RegistrationForm
            onSave={handleSaveWorker}
            onCancel={() => {
              setIsRegistering(false);
              setEditingWorker(null);
            }}
            initialWorker={editingWorker}
          />
        ) : (
          /* TAB LAYOUTS */
          <div className="space-y-6">
            {activeTab === "registry" && (
              <div className="space-y-4">
                
                {/* Search and Filters Bar */}
                <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80 flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-slate-500" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search workers by Name, Health ID (e.g. KL-MHR-10293), or Mobile..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <div>
                      <select
                        value={filterState}
                        onChange={(e) => setFilterState(e.target.value)}
                        className="bg-slate-950 border border-slate-800 text-slate-300 text-xs py-2 px-3 rounded-xl outline-none"
                      >
                        <option value="All">All States of Origin</option>
                        {originStates.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <select
                        value={filterSector}
                        onChange={(e) => setFilterSector(e.target.value)}
                        className="bg-slate-950 border border-slate-800 text-slate-300 text-xs py-2 px-3 rounded-xl outline-none"
                      >
                        <option value="All">All Sectors</option>
                        {occupationSectors.map((sec) => (
                          <option key={sec} value={sec}>{sec}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={() => setIsRegistering(true)}
                      className="ml-auto md:ml-0 flex items-center gap-1.5 px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-md shadow-teal-500/10"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Register Worker</span>
                    </button>
                  </div>
                </div>

                {/* Worker Grid */}
                {filteredWorkers.length === 0 ? (
                  <div className="bg-slate-900/10 border border-slate-800/80 rounded-2xl py-16 text-center text-slate-500 italic text-xs">
                    No migrant workers found matching the active search parameters or filters.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredWorkers.map((worker) => {
                      const workerRecords = records.filter(r => r.workerId === worker.id);
                      return (
                        <div 
                          key={worker.id}
                          className="bg-slate-900/30 hover:bg-slate-900/50 border border-slate-800/60 hover:border-slate-700/60 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[10px] font-mono text-slate-500 font-bold block">{worker.id}</span>
                                <h3 className="font-bold text-slate-100 text-sm tracking-tight mt-0.5">{worker.name}</h3>
                                <p className="text-[10px] text-slate-400 mt-0.5">
                                  {worker.age} yrs • {worker.gender} • Origin: <strong className="text-teal-400">{worker.homeState}</strong>
                                </p>
                              </div>
                              <span className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs font-mono">
                                {worker.bloodGroup}
                              </span>
                            </div>

                            {/* Info list */}
                            <div className="space-y-1.5 text-[11px] text-slate-400 pt-1">
                              <div className="flex items-center gap-1.5">
                                <Building className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                                <span className="truncate">{worker.occupationType}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                                <span className="truncate">{worker.currentLocationInKerala}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                                <span className="font-mono">{worker.phone}</span>
                              </div>
                            </div>

                            {/* Health Scheme Tag */}
                            <div className="pt-1">
                              <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded ${
                                worker.healthSchemeEnrolled 
                                  ? "bg-teal-500/15 text-teal-300 border border-teal-500/20" 
                                  : "bg-amber-500/10 text-amber-300 border border-amber-500/15"
                              }`}>
                                <ShieldCheck className="w-3 h-3" />
                                {worker.healthSchemeEnrolled ? "Scheme Enrolled" : "No Scheme Registered"}
                              </span>
                            </div>
                          </div>

                          {/* Quick Card Footer Action */}
                          <div className="mt-5 pt-3 border-t border-slate-800/60 flex justify-between items-center text-[11px]">
                            <span className="text-slate-500 font-semibold font-mono">
                              {workerRecords.length} Consultations
                            </span>
                            <button
                              onClick={() => setSelectedWorker(worker)}
                              className="text-teal-400 hover:text-teal-300 font-bold transition-colors"
                            >
                              View Health Folder →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === "translator" && <TranslationHub />}

            {activeTab === "sdg" && <SdgDashboard workers={workers} records={records} />}
          </div>
        )}
      </main>

      {/* Sustainable Development Goals Footer Info */}
      <footer className="border-t border-slate-900 bg-slate-950 mt-12 py-8 print:hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-slate-400">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-200 uppercase tracking-wider">
              <Heart className="w-4 h-4 text-teal-400" />
              <span>Sustainable Health Goals</span>
            </div>
            <p className="leading-relaxed text-[11px] text-slate-500">
              Kerala State interstate health registry tracks, monitors, and reduces communicable, occupational, and linguistic vulnerabilities among manual workforces.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-200 text-[11px] uppercase tracking-wider">SDG 3 TARGETS IN FOCUS</h4>
            <p className="text-[11px] leading-relaxed text-slate-500">
              <strong>Target 3.8:</strong> Caseless UHC access via NHM Awaz insurance registers.<br />
              <strong>Target 3.9:</strong> Reducing hazard and particulate-matter bronchitis.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-200 text-[11px] uppercase tracking-wider">SDG 10 TARGETS IN FOCUS</h4>
            <p className="text-[11px] leading-relaxed text-slate-500">
              <strong>Target 10.2:</strong> Facilitating cultural/linguistic equity through real-time Gemini AI clinic translations.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-200 text-[11px] uppercase tracking-wider">NHM KERALA ASSISTANCE</h4>
            <p className="text-[11px] leading-relaxed text-slate-500">
              National Health Mission helpline: 1056<br />
              Welfare Department Awaz desk: 1800 425 2426
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-6 pt-6 border-t border-slate-900 text-center text-[10px] text-slate-600">
          © 2026 National Health Mission, Government of Kerala. All rights reserved. Built for Inter-state workers welfare and language equity.
        </div>
      </footer>
    </div>
  );
}
