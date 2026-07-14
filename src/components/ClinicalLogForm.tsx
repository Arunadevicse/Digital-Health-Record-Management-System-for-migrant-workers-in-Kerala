import React, { useState } from "react";
import { Worker, HealthRecord } from "../types";
import { Stethoscope, Plus, Trash2, Save, X, Activity, ClipboardList } from "lucide-react";

interface ClinicalLogFormProps {
  worker: Worker;
  onSave: (record: Omit<HealthRecord, "id" | "date">) => void;
  onCancel: () => void;
}

const CLINIC_LOCATIONS = [
  "Primary Health Centre (PHC), Kalamassery",
  "Mobile Medical Unit, Perumbavoor",
  "Community Health Centre (CHC), Palakkad",
  "General Hospital, Kozhikode",
  "Interstate Workers Welfare Camp Site, Ernakulam",
  "Taluk Hospital, Aluva"
];

export default function ClinicalLogForm({ worker, onSave, onCancel }: ClinicalLogFormProps) {
  const [clinicLocation, setClinicLocation] = useState(CLINIC_LOCATIONS[0]);
  const [symptoms, setSymptoms] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  
  // Vitals
  const [bpSys, setBpSys] = useState("120");
  const [bpDia, setBpDia] = useState("80");
  const [heartRate, setHeartRate] = useState<number>(75);
  const [temperature, setTemperature] = useState<number>(98.6);
  const [weight, setWeight] = useState<number>(65);

  const [occupationalHazardRisk, setOccupationalHazardRisk] = useState<'Low' | 'Medium' | 'High'>("Low");
  const [treatmentAdvice, setTreatmentAdvice] = useState("");
  
  // Dynamic Medications list
  const [medications, setMedications] = useState<Array<{ name: string; dosage: string; duration: string; notes: string }>>([
    { name: "", dosage: "1-0-1", duration: "5 days", notes: "After food" }
  ]);

  const [followUpRequired, setFollowUpRequired] = useState(false);
  const [followUpDate, setFollowUpDate] = useState("");

  // SDG 3 Tracking indicators
  const [vaccinationUpToDate, setVaccinationUpToDate] = useState(true);
  const [workplaceHygieneAwareness, setWorkplaceHygieneAwareness] = useState(true);
  const [mentalHealthScreeningPassed, setMentalHealthScreeningPassed] = useState(true);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleAddMedication = () => {
    setMedications([...medications, { name: "", dosage: "1-0-1", duration: "5 days", notes: "After food" }]);
  };

  const handleRemoveMedication = (index: number) => {
    const updated = medications.filter((_, i) => i !== index);
    setMedications(updated);
  };

  const handleMedChange = (index: number, key: string, value: string) => {
    const updated = [...medications];
    updated[index] = { ...updated[index], [key]: value };
    setMedications(updated);
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!symptoms.trim()) newErrors.symptoms = "Symptom logs are required";
    if (!diagnosis.trim()) newErrors.diagnosis = "Clinical diagnosis is required";
    if (!treatmentAdvice.trim()) newErrors.treatmentAdvice = "Treatment instructions are required";
    if (followUpRequired && !followUpDate) {
      newErrors.followUpDate = "Follow up date is required if follow up is flagged";
    }
    
    // Check if medication has at least one filled row or validate filled rows
    const hasInvalidMed = medications.some((med) => !med.name.trim());
    if (hasInvalidMed && medications.length > 0) {
      newErrors.medications = "Please specify medication names or remove empty rows";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      workerId: worker.id,
      clinicLocation,
      symptoms: symptoms.trim(),
      diagnosis: diagnosis.trim(),
      vitals: {
        bloodPressure: `${bpSys}/${bpDia}`,
        heartRate: Number(heartRate),
        temperature: Number(temperature),
        weight: Number(weight)
      },
      occupationalHazardRisk,
      treatmentAdvice: treatmentAdvice.trim(),
      prescribedMedications: medications
        .filter((m) => m.name.trim() !== "")
        .map((m) => ({
          name: m.name.trim(),
          dosage: m.dosage.trim(),
          duration: m.duration.trim(),
          notes: m.notes.trim()
        })),
      followUpRequired,
      ...(followUpRequired && { followUpDate }),
      sdg3Indicators: {
        vaccinationUpToDate,
        workplaceHygieneAwareness,
        mentalHealthScreeningPassed
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-xl">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20 text-teal-400">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              New Clinical Consultation Record
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Logging medical checkup details for <span className="text-teal-400 font-bold">{worker.name}</span> ({worker.id})
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-slate-400 hover:text-slate-200 hover:bg-slate-800 p-1.5 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Symptoms, Diagnosis, and Clinic */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/40 pb-1 flex items-center gap-1">
            <ClipboardList className="w-4 h-4 text-teal-400" />
            <span>Consultation Logs</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Clinical Setting / Clinic *</label>
            <select
              value={clinicLocation}
              onChange={(e) => setClinicLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none"
            >
              {CLINIC_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Worker Symptoms *</label>
            <textarea
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none resize-none transition-colors"
              placeholder="e.g. Dry cough for 2 weeks, chest pain while lifting loads. Language: Bengali, assisted by interpreter."
            />
            {errors.symptoms && <span className="text-[10px] text-rose-500 mt-1 block">{errors.symptoms}</span>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Diagnosis (EHR) *</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              placeholder="e.g. Chronic Dust Bronchitis / Acute Strain"
            />
            {errors.diagnosis && <span className="text-[10px] text-rose-500 mt-1 block">{errors.diagnosis}</span>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Treatment & Preventive Advice *</label>
            <textarea
              rows={3}
              value={treatmentAdvice}
              onChange={(e) => setTreatmentAdvice(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none resize-none transition-colors"
              placeholder="Describe medication times, rest guidance, safety mask usage, and hydration (supports SDG 3.9)."
            />
            {errors.treatmentAdvice && <span className="text-[10px] text-rose-500 mt-1 block">{errors.treatmentAdvice}</span>}
          </div>

          {/* Medications Builder */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-bold text-slate-300">Medication Prescription</label>
              <button
                type="button"
                onClick={handleAddMedication}
                className="flex items-center gap-1 text-[10px] font-bold text-teal-400 bg-teal-500/10 border border-teal-500/20 rounded px-2 py-1 hover:bg-teal-500/20 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Medication</span>
              </button>
            </div>

            {errors.medications && <span className="text-[10px] text-rose-500 block">{errors.medications}</span>}

            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {medications.map((med, index) => (
                <div key={index} className="grid grid-cols-12 gap-2 bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                  <div className="col-span-4">
                    <input
                      type="text"
                      placeholder="Med Name (e.g. Paracetamol)"
                      value={med.name}
                      onChange={(e) => handleMedChange(index, "name", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800/80 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-2.5 text-xs outline-none"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder="Dosage (1-0-1)"
                      value={med.dosage}
                      onChange={(e) => handleMedChange(index, "dosage", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800/80 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-2 text-xs outline-none text-center"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder="Duration"
                      value={med.duration}
                      onChange={(e) => handleMedChange(index, "duration", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800/80 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-2 text-xs outline-none text-center"
                    />
                  </div>
                  <div className="col-span-3">
                    <input
                      type="text"
                      placeholder="Instructions"
                      value={med.notes}
                      onChange={(e) => handleMedChange(index, "notes", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800/80 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-2 text-xs outline-none"
                    />
                  </div>
                  <div className="col-span-1 flex items-center justify-center">
                    <button
                      type="button"
                      disabled={medications.length === 1}
                      onClick={() => handleRemoveMedication(index)}
                      className="text-slate-500 hover:text-rose-400 disabled:opacity-40 p-1 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Vitals and SDG indicators */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/40 pb-1 flex items-center gap-1">
            <Activity className="w-4 h-4 text-teal-400" />
            <span>Vitals & Safety Indicators</span>
          </h3>

          {/* Vitals Container */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3.5">
            <h4 className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Diagnostic Vitals</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Blood Pressure (BP)</label>
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={bpSys}
                    onChange={(e) => setBpSys(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-center text-xs font-mono text-slate-200 py-1.5 rounded-lg outline-none focus:border-teal-500"
                    placeholder="Sys"
                  />
                  <span className="text-slate-600 text-xs">/</span>
                  <input
                    type="text"
                    value={bpDia}
                    onChange={(e) => setBpDia(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-center text-xs font-mono text-slate-200 py-1.5 rounded-lg outline-none focus:border-teal-500"
                    placeholder="Dia"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Heart Rate (BPM)</label>
                <input
                  type="number"
                  value={heartRate}
                  onChange={(e) => setHeartRate(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 text-center text-xs font-mono text-slate-200 py-1.5 rounded-lg outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Temperature (°F)</label>
                <input
                  type="number"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 text-center text-xs font-mono text-slate-200 py-1.5 rounded-lg outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Weight (KG)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 text-center text-xs font-mono text-slate-200 py-1.5 rounded-lg outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 font-semibold mb-1">Workplace Occupational Risk</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Low', 'Medium', 'High'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setOccupationalHazardRisk(r)}
                    className={`text-[10px] font-bold py-1.5 rounded-lg border transition-all ${
                      occupationalHazardRisk === r
                        ? r === "Low"
                          ? "bg-teal-500/20 border-teal-500 text-teal-400 shadow-md shadow-teal-500/10"
                          : r === "Medium"
                          ? "bg-amber-500/20 border-amber-500 text-amber-400 shadow-md shadow-amber-500/10"
                          : "bg-rose-500/20 border-rose-500 text-rose-400 shadow-md shadow-rose-500/10"
                        : "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-400"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Follow Up */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={followUpRequired}
                onChange={(e) => setFollowUpRequired(e.target.checked)}
                className="rounded border-slate-800 text-teal-500 focus:ring-0 w-3.5 h-3.5 bg-slate-900"
              />
              <span className="text-xs font-bold text-slate-200">Follow-Up Required</span>
            </label>

            {followUpRequired && (
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Planned Date *</label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-lg py-1.5 px-3 text-xs outline-none focus:border-teal-500"
                />
                {errors.followUpDate && <span className="text-[10px] text-rose-500 mt-1 block">{errors.followUpDate}</span>}
              </div>
            )}
          </div>

          {/* SDG Aligned Health Screening Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">
              SDG-3 Preventive Health Audit
            </h4>
            
            <div className="space-y-2 text-[11px] text-slate-300">
              <label className="flex items-center justify-between cursor-pointer select-none py-1 border-b border-slate-900">
                <span>Routine Immunization Status Up-To-Date</span>
                <input
                  type="checkbox"
                  checked={vaccinationUpToDate}
                  onChange={(e) => setVaccinationUpToDate(e.target.checked)}
                  className="rounded border-slate-800 text-teal-500 focus:ring-0 w-3.5 h-3.5 bg-slate-900"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer select-none py-1 border-b border-slate-900">
                <span>Work Hygiene & Mask Training Completed</span>
                <input
                  type="checkbox"
                  checked={workplaceHygieneAwareness}
                  onChange={(e) => setWorkplaceHygieneAwareness(e.target.checked)}
                  className="rounded border-slate-800 text-teal-500 focus:ring-0 w-3.5 h-3.5 bg-slate-900"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer select-none py-1">
                <span>General Psychological Well-being Checked</span>
                <input
                  type="checkbox"
                  checked={mentalHealthScreeningPassed}
                  onChange={(e) => setMentalHealthScreeningPassed(e.target.checked)}
                  className="rounded border-slate-800 text-teal-500 focus:ring-0 w-3.5 h-3.5 bg-slate-900"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 pt-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition-all active:scale-95"
        >
          Discard
        </button>
        <button
          type="submit"
          className="flex items-center gap-1.5 px-5 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-lg text-xs font-bold transition-all shadow-md active:scale-95 shadow-teal-500/20"
        >
          <Save className="w-4 h-4" />
          <span>Save Consultation</span>
        </button>
      </div>
    </form>
  );
}
