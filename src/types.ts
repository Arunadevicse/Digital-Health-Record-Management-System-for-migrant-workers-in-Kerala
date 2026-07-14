export interface Worker {
  id: string; // unique ID like 'KL-MHR-10293'
  name: string;
  age: number;
  gender: string;
  homeState: string; // West Bengal, Assam, Bihar, Odisha, Uttar Pradesh, etc.
  languagesSpoken: string[]; // Bengali, Hindi, Assamese, Odia, etc.
  phone: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  currentLocationInKerala: string; // Ernakulam, Kozhikode, Thiruvananthapuram, Alappuzha, etc.
  occupationType: string; // Construction, Agriculture, Factory, Plywood, Hospitality, etc.
  healthSchemeEnrolled: boolean; // Karunya Arogya Suraksha Padhathi (KASP) or Awaz Insurance
  registrationDate: string;
}

export interface HealthRecord {
  id: string;
  workerId: string;
  date: string;
  clinicLocation: string;
  symptoms: string;
  symptomsTranslated?: string; // in Malayalam/English
  diagnosis: string;
  vitals: {
    bloodPressure: string; // e.g. "120/80"
    heartRate: number; // bpm
    temperature: number; // °F
    weight?: number; // kg
  };
  occupationalHazardRisk: 'Low' | 'Medium' | 'High';
  treatmentAdvice: string; // translated or simplified advice
  treatmentAdviceTranslated?: {
    language: string;
    translation: string;
  };
  prescribedMedications: Array<{
    name: string;
    dosage: string; // e.g., "1-0-1"
    duration: string; // e.g., "5 days"
    notes?: string; // e.g., "After food"
  }>;
  followUpRequired: boolean;
  followUpDate?: string;
  sdg3Indicators: {
    vaccinationUpToDate: boolean;
    workplaceHygieneAwareness: boolean;
    mentalHealthScreeningPassed: boolean;
  };
}

export interface TranslationHistory {
  id: string;
  timestamp: string;
  sourceLanguage: string;
  targetLanguage: string;
  originalText: string;
  translatedText: string;
  category: 'prescription' | 'symptoms' | 'education';
}
