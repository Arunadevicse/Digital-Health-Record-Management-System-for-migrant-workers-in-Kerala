import React, { useState } from "react";
import { Worker } from "../types";
import { UserPlus, Save, X, Info, ShieldCheck } from "lucide-react";

interface RegistrationFormProps {
  onSave: (worker: Omit<Worker, "id" | "registrationDate"> & { id?: string }) => void;
  onCancel: () => void;
  initialWorker?: Worker | null;
}

const INDIAN_STATES = [
  "West Bengal",
  "Assam",
  "Bihar",
  "Odisha",
  "Jharkhand",
  "Uttar Pradesh",
  "Tamil Nadu",
  "Karnataka",
  "Andhra Pradesh",
  "Other"
];

const KERALA_DISTRICTS = [
  "Ernakulam (Kochi/Perumbavoor)",
  "Kozhikode",
  "Thiruvananthapuram",
  "Palakkad",
  "Thrissur",
  "Alappuzha",
  "Kollam",
  "Malappuram",
  "Kannur",
  "Kottayam",
  "Idukki",
  "Wayanad",
  "Pathanamthitta",
  "Kasaragod"
];

const OCCUPATIONS = [
  "Construction & Masonry",
  "Plywood Factory",
  "Agriculture & Tea Plantations",
  "Brick Kiln",
  "Hotel & Hospitality",
  "Stone Quarry",
  "Textile & Handloom",
  "Other Manual Labor"
];

const LANGUAGES = ["Bengali", "Hindi", "Assamese", "Odia", "Bhojpuri", "Malayalam", "Tamil", "English"];

export default function RegistrationForm({ onSave, onCancel, initialWorker }: RegistrationFormProps) {
  const [name, setName] = useState(initialWorker?.name || "");
  const [age, setAge] = useState<number>(initialWorker?.age || 28);
  const [gender, setGender] = useState(initialWorker?.gender || "Male");
  const [homeState, setHomeState] = useState(initialWorker?.homeState || "West Bengal");
  const [languagesSpoken, setLanguagesSpoken] = useState<string[]>(initialWorker?.languagesSpoken || ["Bengali"]);
  const [phone, setPhone] = useState(initialWorker?.phone || "");
  const [bloodGroup, setBloodGroup] = useState(initialWorker?.bloodGroup || "O+");
  const [currentLocationInKerala, setCurrentLocationInKerala] = useState(initialWorker?.currentLocationInKerala || "Ernakulam (Kochi/Perumbavoor)");
  const [occupationType, setOccupationType] = useState(initialWorker?.occupationType || "Construction & Masonry");
  const [healthSchemeEnrolled, setHealthSchemeEnrolled] = useState(initialWorker?.healthSchemeEnrolled || false);
  
  // Emergency Contact
  const [emergencyName, setEmergencyName] = useState(initialWorker?.emergencyContact?.name || "");
  const [emergencyRelation, setEmergencyRelation] = useState(initialWorker?.emergencyContact?.relationship || "");
  const [emergencyPhone, setEmergencyPhone] = useState(initialWorker?.emergencyContact?.phone || "");

  // Arrays
  const [allergiesText, setAllergiesText] = useState(initialWorker?.allergies?.join(", ") || "None");
  const [chronicText, setChronicText] = useState(initialWorker?.chronicConditions?.join(", ") || "None");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleLanguageChange = (lang: string) => {
    if (languagesSpoken.includes(lang)) {
      setLanguagesSpoken(languagesSpoken.filter((l) => l !== lang));
    } else {
      setLanguagesSpoken([...languagesSpoken, lang]);
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim() || !/^\d{10}$/.test(phone.trim())) {
      newErrors.phone = "Valid 10-digit phone number is required";
    }
    if (!emergencyName.trim()) newErrors.emergencyName = "Emergency contact name is required";
    if (!emergencyRelation.trim()) newErrors.emergencyRelation = "Relationship is required";
    if (!emergencyPhone.trim() || !/^\d{10}$/.test(emergencyPhone.trim())) {
      newErrors.emergencyPhone = "Valid 10-digit contact number is required";
    }
    if (languagesSpoken.length === 0) {
      newErrors.languages = "Select at least one language";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const parsedAllergies = allergiesText
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
    
    const parsedChronic = chronicText
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    onSave({
      ...(initialWorker && { id: initialWorker.id }),
      name: name.trim(),
      age: Number(age),
      gender,
      homeState,
      languagesSpoken,
      phone: phone.trim(),
      emergencyContact: {
        name: emergencyName.trim(),
        relationship: emergencyRelation.trim(),
        phone: emergencyPhone.trim()
      },
      bloodGroup,
      allergies: parsedAllergies,
      chronicConditions: parsedChronic,
      currentLocationInKerala,
      occupationType,
      healthSchemeEnrolled
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-xl">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20 text-teal-400">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              {initialWorker ? "Modify Migrant Worker Profile" : "Register Interstate Migrant Worker"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Enter demographic, language, and clinical indicators aligned with SDG target metrics.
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Section 1: Demographics */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/40 pb-1">
            Demographics & Occupation
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              placeholder="e.g. Subrata Das"
            />
            {errors.name && <span className="text-[10px] text-rose-500 mt-1 block">{errors.name}</span>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Age *</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
                min="14"
                max="90"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Gender *</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">State of Origin *</label>
              <select
                value={homeState}
                onChange={(e) => setHomeState(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Blood Group *</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              >
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Sector of Employment *</label>
            <select
              value={occupationType}
              onChange={(e) => setOccupationType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
            >
              {OCCUPATIONS.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Host Location in Kerala *</label>
            <select
              value={currentLocationInKerala}
              onChange={(e) => setCurrentLocationInKerala(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
            >
              {KERALA_DISTRICTS.map((dst) => (
                <option key={dst} value={dst}>
                  {dst}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Personal Phone Number *</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              placeholder="10-digit mobile number"
            />
            {errors.phone && <span className="text-[10px] text-rose-500 mt-1 block">{errors.phone}</span>}
          </div>
        </div>

        {/* Section 2: Languages and Emergency */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/40 pb-1">
            Interstate Logistics & Health Screening
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Spoken Languages * (Multi-select)</label>
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              {LANGUAGES.map((lang) => (
                <label key={lang} className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={languagesSpoken.includes(lang)}
                    onChange={() => handleLanguageChange(lang)}
                    className="rounded border-slate-800 text-teal-500 focus:ring-0 w-3.5 h-3.5 bg-slate-900"
                  />
                  <span>{lang}</span>
                </label>
              ))}
            </div>
            {errors.languages && <span className="text-[10px] text-rose-500 mt-1 block">{errors.languages}</span>}
          </div>

          {/* Emergency Contact Group */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-3">
            <h4 className="text-[11px] font-bold text-teal-400 tracking-wider uppercase flex items-center gap-1">
              <span>Emergency Contact (Home State)</span>
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              <div>
                <input
                  type="text"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-3 text-xs outline-none"
                  placeholder="Contact Full Name"
                />
                {errors.emergencyName && <span className="text-[9px] text-rose-500 mt-0.5 block">{errors.emergencyName}</span>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    value={emergencyRelation}
                    onChange={(e) => setEmergencyRelation(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-3 text-xs outline-none"
                    placeholder="Relation (e.g. Father, Wife)"
                  />
                  {errors.emergencyRelation && <span className="text-[9px] text-rose-500 mt-0.5 block">{errors.emergencyRelation}</span>}
                </div>
                <div>
                  <input
                    type="text"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-1.5 px-3 text-xs outline-none"
                    placeholder="10-digit mobile"
                  />
                  {errors.emergencyPhone && <span className="text-[9px] text-rose-500 mt-0.5 block">{errors.emergencyPhone}</span>}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Allergies (comma separated)
            </label>
            <input
              type="text"
              value={allergiesText}
              onChange={(e) => setAllergiesText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              placeholder="e.g. Penicillin, Dust, Sulfa drugs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Chronic Pre-Existing Conditions (comma separated)
            </label>
            <input
              type="text"
              value={chronicText}
              onChange={(e) => setChronicText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 text-slate-200 rounded-lg py-2 px-3 text-xs outline-none transition-colors"
              placeholder="e.g. Hypertension, Mild Asthma, Diabetes, None"
            />
          </div>

          {/* SDG & Scheme Enrollment Card */}
          <div className="bg-teal-950/10 border border-teal-500/20 rounded-xl p-3.5 flex items-start gap-2.5">
            <div className="mt-0.5 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={healthSchemeEnrolled}
                  onChange={(e) => setHealthSchemeEnrolled(e.target.checked)}
                  className="rounded border-teal-500/30 text-teal-500 focus:ring-0 w-4 h-4 bg-slate-900"
                />
                <span className="text-xs font-bold text-teal-300">
                  Enrolled in Awaz Health Insurance / KASP Scheme
                </span>
              </label>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Kerala's Awaz Scheme & Karunya Scheme provide cashless treatment for migrant workers. Flagging this helps monitors measure state equity metrics (supports **SDG 10: Reduced Inequalities**).
              </p>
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
          <span>Save Profile</span>
        </button>
      </div>
    </form>
  );
}
